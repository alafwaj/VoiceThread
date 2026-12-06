// The Activity page behind the bell (FR-28): replies to my posts and new
// followers, newest first, split into "New" and "Earlier" as in the Figma
// "Notifications" frame. "New" means newer than the last visit to this page.
import { useEffect, useState } from 'react';
import { api, shortDate } from '../api.js';
import { linkTo } from '../router.js';
import Avatar from '../components/Avatar.jsx';

export const SEEN_KEY = 'vt_seen_notifications';

export default function Notifications({ onSeen }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const [seenBefore] = useState(() => localStorage.getItem(SEEN_KEY) || '');

  useEffect(() => {
    api('GET', '/notifications')
      .then(({ notifications }) => {
        setItems(notifications);
        if (notifications[0]) localStorage.setItem(SEEN_KEY, notifications[0].createdAt);
        onSeen?.();
      })
      .catch((err) => setError(err.message));
  }, [onSeen]);

  return (
    <section>
      <h1 className="page-title">Activity</h1>
      {error && <p className="error" role="alert">{error}</p>}
      {items && !items.length && <p className="empty">No activity yet. Replies to your posts and new followers show up here.</p>}
      {[
        ['New', items?.filter((n) => n.createdAt > seenBefore)],
        ['Earlier', items?.filter((n) => n.createdAt <= seenBefore)],
      ].map(([group, list]) => list?.length > 0 && (
      <div key={group} className={`activity-group activity-${group.toLowerCase()}`}>
      <h2 className="set-label">{group}</h2>
      <ul className="people activity">
        {list.map((n, i) => (
          <li key={i}>
            <a className="person" href={linkTo(n.type === 'reply' ? `/thread/${n.postId}` : `/profile/${n.userId}`)}>
              <Avatar user={n} size={40} />
              <span>
                <strong>{n.username}</strong>{' '}
                {n.type === 'reply' ? <>replied to {n.parentTitle ? <>“{n.parentTitle}”</> : 'your reply'}</> : 'started following you'}
                <span className="muted small"> · {shortDate(n.createdAt)}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      </div>
      ))}
    </section>
  );
}
