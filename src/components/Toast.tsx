import { useEffect, useState } from 'react';

interface Props {
  message: string;
  kind: 'up' | 'down' | 'info';
  onDone: () => void;
}

export default function Toast({ message, kind, onDone }: Props) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const hide = setTimeout(() => setVisible(false), 2200);
    const done = setTimeout(onDone, 2700);
    return () => { clearTimeout(hide); clearTimeout(done); };
  }, [message]);

  return (
    <div className={`toast toast-${kind} ${visible ? 'toast-in' : 'toast-out'}`}>
      <span className="toast-icon">
        {kind === 'up' ? '🔥' : kind === 'down' ? '💡' : 'ℹ️'}
      </span>
      <span className="toast-msg">{message}</span>
    </div>
  );
}
