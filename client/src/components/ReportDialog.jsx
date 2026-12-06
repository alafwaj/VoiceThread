// Report a post (FR-30, backlog B-20), laid out like the Figma "Report a post"
// frame: a full screen with a few reasons to pick from and optional details.
// The server still gets one written reason of 5 to 500 characters, made from
// the choice and the details, for example "Reported as: Spam".
import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { ArrowLeftIcon } from './Icons.jsx';

const REASONS = ['Spam', 'Harassment', 'Hate speech', 'Something else'];

export default function ReportDialog({ postId, onClose, onDone }) {
  const [choice, setChoice] = useState(REASONS[0]);
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    box.current?.querySelector('input')?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function submit(e) {
    e.preventDefault();
    const extra = details.trim();
    if (choice === 'Something else' && extra.length < 5) return setError('Tell the team what is wrong (at least 5 characters).');
    setBusy(true);
    setError('');
    try {
      // "Spam" alone is under 5 characters, so the reason always starts with "Reported as:".
      const reason = `Reported as: ${choice}${extra ? `. ${extra}` : ''}`;
      await api('POST', '/reports', { postId, reason });
      onDone();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <div className="report-screen" role="dialog" aria-modal="true" aria-labelledby="report-title">
      <form className="report-form" ref={box} onSubmit={submit}>
        <div className="page-bar page-bar-center">
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Cancel and go back"><ArrowLeftIcon /></button>
          <h1 id="report-title" className="page-title">Report a post</h1>
          <span className="icon-btn" aria-hidden="true" />
        </div>
        <fieldset className="report-choices">
          <legend>Why are you reporting this post?</legend>
          {REASONS.map((r) => (
            <label key={r} className={`radio-row${choice === r ? ' radio-on' : ''}`}>
              <input type="radio" name="reason" value={r} checked={choice === r} onChange={() => setChoice(r)} />
              <span>{r}</span>
            </label>
          ))}
        </fieldset>
        <label className="field">
          <span className="sr-only">Details{choice === 'Something else' ? '' : ' (optional)'}</span>
          <textarea value={details} onChange={(e) => setDetails(e.target.value)} rows={3} maxLength={450}
            placeholder={choice === 'Something else' ? 'Details' : 'Details (optional)'} />
        </label>
        <p className="small muted">Your name is not shown to the person who posted it.</p>
        {error && <p className="error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary btn-big" disabled={busy}>{busy ? 'Sending…' : 'Send report'}</button>
      </form>
    </div>
  );
}
