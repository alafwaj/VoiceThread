// Recording an original post or a reply (FR-06 to FR-10, FR-14), laid out
// like Rayyan's Figma frames "Recording", "Review Recording" and "Confirm
// publish": a red "Recording" indicator, a live sound wave, a bar with the
// 30-second minimum and 5-minute maximum, then a review step with Preview,
// Re-Record and Post. Asks for confirmation before publishing (Rayyan's
// ethical points for this screen). The title and topics are asked for once,
// on the review step.
import { useEffect, useRef, useState } from 'react';
import { api, formatTime } from '../api.js';
import { go } from '../router.js';
import { CloseIcon, MicIcon } from '../components/Icons.jsx';
import { useNotice } from '../components/Toast.jsx';

const MIN = 30;
const MAX = 300;
const BARS = 46; // bars in the sound wave box
const TYPES = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/ogg', 'audio/mp4'];

function pickType() {
  if (typeof MediaRecorder === 'undefined') return null;
  return TYPES.find((t) => MediaRecorder.isTypeSupported?.(t)) ?? '';
}

function micMessage(err) {
  if (err?.name === 'NotAllowedError' || err?.name === 'SecurityError') {
    return 'The microphone is blocked. Click the lock or camera icon in the address bar, allow the microphone for this site, then try again.';
  }
  if (err?.name === 'NotFoundError' || err?.name === 'OverconstrainedError') {
    return 'No microphone was found. Plug one in or check your sound settings, then try again.';
  }
  if (err?.name === 'NotReadableError') return 'Another app is using the microphone. Close it and try again.';
  return 'Recording is not available in this browser. Use the latest Chrome or Edge.';
}

export default function Record({ replyToId }) {
  const isReply = Boolean(replyToId);
  const [parent, setParent] = useState(null);
  const [topics, setTopics] = useState([]);
  const [state, setState] = useState('idle'); // idle | recording | done
  const [elapsed, setElapsed] = useState(0);
  const [blob, setBlob] = useState(null);
  const [url, setUrl] = useState('');
  const [micError, setMicError] = useState('');
  const [form, setForm] = useState({ title: '', description: '', topicIds: [] });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [allowDownloads, setAllowDownloads] = useState(false); // FR-32: off by default
  const notice = useNotice();
  const [levels, setLevels] = useState([]); // loudness every 200 ms, 0 to 1
  const [previewing, setPreviewing] = useState(false);
  const [previewAt, setPreviewAt] = useState(0);
  const rec = useRef({});
  const preview = useRef(null);

  useEffect(() => {
    if (isReply) {
      api('GET', `/posts/${replyToId}/thread`)
        .then(({ tree }) => {
          const find = (n) => (n.post.id === replyToId ? n.post : n.children.map(find).find(Boolean));
          setParent(find(tree));
        })
        .catch((err) => setError(err.message));
    } else {
      api('GET', '/topics').then(({ topics: t }) => setTopics(t)).catch((err) => setError(err.message));
    }
  }, [isReply, replyToId]);

  // Stop the microphone if the user leaves the page while recording.
  useEffect(() => () => stopTracks(), []);
  useEffect(() => () => url && URL.revokeObjectURL(url), [url]);

  function stopTracks() {
    clearInterval(rec.current.timer);
    rec.current.stream?.getTracks().forEach((t) => t.stop());
    rec.current.audioCtx?.close().catch(() => {});
  }

  // How loud the microphone is right now, for the live sound wave.
  function level() {
    const an = rec.current.analyser;
    if (!an) return 0.3;
    const data = new Uint8Array(an.fftSize);
    an.getByteTimeDomainData(data);
    let sum = 0;
    for (const v of data) sum += ((v - 128) / 128) ** 2;
    return Math.min(1, Math.sqrt(sum / data.length) * 4);
  }

  async function start() {
    // A second tap while the microphone is still starting would make a second
    // recorder whose timer keeps running after Stop, so ignore it.
    if (rec.current.starting || rec.current.recorder?.state === 'recording') return;
    rec.current.starting = true;
    // Re-Record: stop the preview first, so it does not play over the new recording.
    preview.current?.pause();
    setPreviewing(false);
    setPreviewAt(0);
    setMicError('');
    setError('');
    const type = pickType();
    if (type === null || !navigator.mediaDevices?.getUserMedia) {
      rec.current.starting = false;
      return setMicError(micMessage());
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (err) {
      rec.current.starting = false;
      return setMicError(micMessage(err));
    }
    const recorder = new MediaRecorder(stream, type ? { mimeType: type } : undefined);
    const chunks = [];
    recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    recorder.onstop = () => {
      stopTracks();
      const seconds = Math.min(MAX, (Date.now() - rec.current.startedAt) / 1000);
      const b = new Blob(chunks, { type: recorder.mimeType || type || 'audio/webm' });
      setElapsed(seconds);
      setBlob(b);
      setUrl(URL.createObjectURL(b));
      setState('done');
    };
    rec.current = { recorder, stream, startedAt: Date.now(), starting: false };
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const audioCtx = new Ctx();
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 1024;
      audioCtx.createMediaStreamSource(stream).connect(analyser);
      Object.assign(rec.current, { audioCtx, analyser });
    } catch {
      // No sound wave in this browser; recording still works.
    }
    setLevels([]);
    rec.current.timer = setInterval(() => {
      const s = (Date.now() - rec.current.startedAt) / 1000;
      setElapsed(s);
      setLevels((l) => [...l, level()]);
      // FR-07: recording stops by itself at 5 minutes.
      if (s >= MAX && recorder.state === 'recording') recorder.stop();
    }, 200);
    recorder.start(1000);
    setElapsed(0);
    setBlob(null);
    setState('recording');
  }

  function stop() {
    if (rec.current.recorder?.state === 'recording') rec.current.recorder.stop();
  }

  // Cancel while recording: stop and throw the recording away.
  function cancel() {
    const r = rec.current.recorder;
    if (r?.state === 'recording') {
      r.onstop = () => stopTracks();
      r.stop();
    }
    setBlob(null);
    setUrl('');
    setElapsed(0);
    setLevels([]);
    setState('idle');
    setConfirming(false);
  }

  function togglePreview() {
    const a = preview.current;
    if (!a) return;
    if (a.paused) a.play().catch(() => {});
    else a.pause();
  }

  function toggleTopic(id) {
    const has = form.topicIds.includes(id);
    if (!has && form.topicIds.length >= 3) return;
    setForm({ ...form, topicIds: has ? form.topicIds.filter((t) => t !== id) : [...form.topicIds, id] });
  }

  const tooShort = elapsed < MIN;
  const formOk = isReply || (form.title.trim() && form.topicIds.length >= 1);
  const canPublish = state === 'done' && blob && !tooShort && formOk;

  async function publish() {
    setBusy(true);
    setError('');
    const data = new FormData();
    const ext = blob.type.includes('ogg') ? 'ogg' : blob.type.includes('mp4') ? 'm4a' : 'webm';
    data.append('audio', blob, `recording.${ext}`);
    data.append('durationSeconds', String(Math.round(elapsed)));
    data.append('allowDownloads', allowDownloads ? 'true' : 'false');
    try {
      if (isReply) {
        const { post } = await api('POST', `/posts/${replyToId}/replies`, data);
        go(`/thread/${post.id}`);
        notice('Your reply is published.');
      } else {
        data.append('title', form.title);
        data.append('description', form.description);
        form.topicIds.forEach((t) => data.append('topicIds', String(t)));
        const { post } = await api('POST', '/posts', data);
        go(`/thread/${post.id}`);
        notice('Your post is published.');
      }
    } catch (err) {
      setError(err.message);
      setBusy(false);
      setConfirming(false);
    }
  }

  const pct = Math.min(100, (elapsed / MAX) * 100);
  const atLimit = state === 'done' && elapsed >= MAX - 0.5;
  // While recording, the newest bars; after, the whole recording squeezed into the box.
  const bars = state === 'recording'
    ? levels.slice(-BARS)
    : Array.from({ length: Math.min(BARS, levels.length) }, (_, i) => {
        const from = Math.floor((i * levels.length) / BARS);
        const to = Math.max(from + 1, Math.floor(((i + 1) * levels.length) / BARS));
        return Math.max(...levels.slice(from, to));
      });
  const cursor = state === 'recording' ? Math.min(1, bars.length / BARS) : elapsed ? previewAt / elapsed : 0;

  return (
    <section className="record">
      <div className="page-bar page-bar-center record-bar">
        <button type="button" className="icon-btn" onClick={() => window.history.back()} aria-label="Close and go back"><CloseIcon /></button>
        <h1 className="page-title">{isReply ? 'Record a reply' : 'Record a post'}</h1>
        <span className="icon-btn" aria-hidden="true" />
      </div>

      {isReply && parent && (
        <p className="replying-to">
          Replying to {parent.isDeleted ? 'a deleted post' : <strong>{parent.author.displayName}</strong>}
          {parent.title ? <>: “{parent.title}”</> : ''}
        </p>
      )}

      {atLimit && <p className="limit-note" role="status">You reached the 5:00 limit.</p>}

      {state === 'done' && (
        <>
          <h2 className="review-title">Review Recording</h2>
          {!isReply && (
            <label className="field">
              <span className="sr-only">Title (required)</span>
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} maxLength={100} placeholder="Title (required)" required />
            </label>
          )}
          <label className="downloads-row">
            <span>Allow downloads<small>Off by default</small></span>
            <input type="checkbox" role="switch" className="switch" checked={allowDownloads} onChange={(e) => setAllowDownloads(e.target.checked)} />
          </label>
        </>
      )}

      {state === 'recording' && (
        <p className="rec-indicator" role="status"><span className="rec-dot" aria-hidden="true" /> Recording</p>
      )}
      <p className="rec-time" aria-live="off">{formatTime(state === 'done' && previewing ? previewAt : elapsed)}</p>

      <div className={`wave-box wave-box-${state}`} aria-hidden="true">
        <div className="wave-box-bars">
          {bars.map((h, i) => <span key={i} style={{ height: `${Math.max(6, h * 100)}%` }} />)}
          {state !== 'done' && Array.from({ length: BARS - bars.length }, (_, i) => <span key={`d${i}`} className="dot" />)}
        </div>
        {state !== 'idle' && <span className="wave-cursor" style={{ left: `${cursor * 100}%` }} />}
      </div>

      {state === 'done' ? (
        <p className="rec-ends"><span>0:00</span><span>{formatTime(elapsed)}</span></p>
      ) : (
        <div className="rec-limits">
          <div className="rec-bar"><span style={{ width: `${pct}%` }} /><i style={{ left: `${(MIN / MAX) * 100}%` }} /></div>
          <p className="rec-ends"><span>Min 0:30</span><span>Max 5:00</span></p>
        </div>
      )}

      <p className="small muted center rec-help">
        {state === 'recording' && tooShort && `Keep going: at least ${MIN} seconds (${Math.ceil(MIN - elapsed)} s to go).`}
        {state === 'recording' && !tooShort && 'Your microphone is on. Recording stops by itself at 5 minutes.'}
        {state === 'idle' && 'Recordings are 30 seconds to 5 minutes long. Tap the microphone to start.'}
        {state === 'done' && tooShort && 'This recording is shorter than 30 seconds. Re-record to publish.'}
      </p>

      {state === 'idle' && (
        <div className="rec-controls">
          <button type="button" className="rec-btn" onClick={start} aria-label="Start recording"><MicIcon /></button>
        </div>
      )}
      {state === 'recording' && (
        <div className="rec-controls">
          <span className="rec-stop-wrap">
            <button type="button" className="rec-stop" onClick={stop} aria-label="Stop recording"><span /></button>
            <span className="small muted">Stop</span>
          </span>
          <button type="button" className="pill rec-cancel" onClick={cancel}>Cancel</button>
        </div>
      )}
      {state === 'done' && (
        <>
          <audio ref={preview} src={url} onPlay={() => setPreviewing(true)} onPause={() => setPreviewing(false)}
            onEnded={() => { setPreviewing(false); setPreviewAt(0); }} onTimeUpdate={(e) => setPreviewAt(e.currentTarget.currentTime)} />
          <div className="rec-controls rec-controls-col">
            <button type="button" className="play-btn preview-btn" onClick={togglePreview} aria-label={previewing ? 'Pause the preview' : 'Preview your recording'}>
              {previewing ? (
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="3.6" height="14" rx="1" /><rect x="13.9" y="5" width="3.6" height="14" rx="1" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.8v12.4a1 1 0 0 0 1.5.86l9.7-6.2a1 1 0 0 0 0-1.72L10 4.94a1 1 0 0 0-1.5.86Z" /></svg>
              )}
            </button>
            <span className="small muted">Preview</span>
          </div>
        </>
      )}
      {micError && <p className="error" role="alert">{micError}</p>}

      {state === 'done' && (
        <div className="review-actions">
          <button type="button" className="btn btn-outline-ink btn-big" onClick={start}>Re-Record</button>
          <button type="button" className="btn btn-primary btn-big" disabled={!canPublish || busy} onClick={() => setConfirming(true)}>Post</button>
        </div>
      )}

      {state === 'done' && !isReply && (
        <div className="stack review-extra">
          <fieldset className="field">
            <legend>Topics (choose 1 to 3)</legend>
            <div className="chips">
              {topics.map((t) => {
                const on = form.topicIds.includes(t.id);
                return (
                  <button key={t.id} type="button" className={`chip chip-toggle${on ? ' chip-on' : ''}`} aria-pressed={on}
                    onClick={() => toggleTopic(t.id)} disabled={!on && form.topicIds.length >= 3}>
                    {on ? '✓ ' : ''}{t.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <label className="field">
            <span className="sr-only">Description (optional)</span>
            <textarea rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} maxLength={500} placeholder="Description (optional)" />
          </label>
        </div>
      )}

      {error && <p className="error" role="alert">{error}</p>}
      {!canPublish && state === 'done' && !tooShort && !formOk && <p className="small muted center">Add a title and at least one topic to post.</p>}

      {confirming && (
        <div className="dialog-backdrop" onClick={() => !busy && setConfirming(false)}>
          <div className="dialog" role="dialog" aria-modal="true" aria-labelledby="confirm-title" onClick={(e) => e.stopPropagation()}>
            <h2 id="confirm-title">Publish this {isReply ? 'reply' : 'post'}?</h2>
            <p className="muted">
              Everyone on VoiceThread will be able to hear it ({formatTime(elapsed)}).
              {allowDownloads ? ' Others will also be able to download it.' : ' Downloads are off.'} You can delete it later from the post.
            </p>
            <div className="row-end">
              <button type="button" className="btn btn-ghost" onClick={() => setConfirming(false)} disabled={busy}>Cancel</button>
              <button type="button" className="btn btn-primary" onClick={publish} disabled={busy} autoFocus>
                {busy ? 'Publishing…' : 'Publish'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
