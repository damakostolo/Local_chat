import { useEffect, useRef } from 'react';
import '../styles/message-list.css';

function MessageList({ messages, currentUserName }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="message-list message-list--empty">
        <p>Поки що повідомлень немає. Почніть розмову першими.</p>
      </div>
    );
  }

  return (
    <div className="message-list">
      {messages.map((message) => {
        if (message.type === 'system') {
          return (
            <div className="system-message" key={message.id}>
              <span>{message.text}</span>
              <time>{formatTime(message.timestamp)}</time>
            </div>
          );
        }

        const isOwnMessage = message.author === currentUserName;

        return (
          <article
            className={`message-card ${isOwnMessage ? 'message-card--own' : ''}`}
            key={message.id}
          >
            <header className="message-card__meta">
              <strong>{message.author}</strong>
              <time>{formatTime(message.timestamp)}</time>
            </header>
            <p>{message.text}</p>
          </article>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}

function formatTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString('uk-UA', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

export default MessageList;
