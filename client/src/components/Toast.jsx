// Two kinds of short messages, both read out by screen readers:
// a toast at the bottom ("Link copied"), and a banner at the top of the page
// for things the user must not miss: "Your post is published." and "This post
// was deleted while you were listening." (Sara's feedback, Figma frames
// "Post published" and "Deleted while listening").
import { createContext, useCallback, useContext, useState } from 'react';
import { CloseIcon } from './Icons.jsx';

const ToastContext = createContext(() => {});
const NoticeContext = createContext(() => {});
const NoticeStateContext = createContext({ notice: null, close: () => {} });

export function ToastProvider({ children }) {
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState(null);
  const show = useCallback((text) => {
    setMessage(text);
    clearTimeout(window.__vtToast);
    window.__vtToast = setTimeout(() => setMessage(''), 2600);
  }, []);
  // kind is 'success' (red, as in "Post published") or 'warning' (yellow).
  const showNotice = useCallback((text, kind = 'success') => {
    setNotice({ text, kind });
    clearTimeout(window.__vtNotice);
    window.__vtNotice = setTimeout(() => setNotice(null), 6000);
  }, []);
  return (
    <ToastContext.Provider value={show}>
      <NoticeContext.Provider value={showNotice}>
        <NoticeStateContext.Provider value={{ notice, close: () => setNotice(null) }}>
        {children}
        </NoticeStateContext.Provider>
        <div className="toast" role="status" aria-live="polite" data-show={message ? 'yes' : 'no'}>
          {message}
        </div>
      </NoticeContext.Provider>
    </ToastContext.Provider>
  );
}

export const useToast = () => useContext(ToastContext);
export const useNotice = () => useContext(NoticeContext);

// Where the banner appears: at the top of the page content, so it pushes the
// page down instead of covering it, as in the Figma frames.
export function NoticeSlot() {
  const { notice, close } = useContext(NoticeStateContext);
  return (
    <div className="notice-slot" role="status" aria-live="polite">
      {notice && (
        <p className={`notice notice-${notice.kind}`}>
          <span>{notice.text}</span>
          <button type="button" className="notice-close" onClick={close} aria-label="Close the message"><CloseIcon /></button>
        </p>
      )}
    </div>
  );
}
