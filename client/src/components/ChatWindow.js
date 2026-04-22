import MessageList from './MessageList';
import MessageInput from './MessageInput';
import UserList from './UserList';
import '../styles/chat-window.css';

function ChatWindow({
  currentUser,
  messages,
  users,
  onSendMessage,
  connectionState,
  errorMessage
}) {
  return (
    <section className="chat-layout">
      <aside className="chat-sidebar">
        <div className="sidebar-block">
          <p className="sidebar-label">Ви увійшли як</p>
          <h2>{currentUser.name}</h2>
        </div>
        <UserList currentUserName={currentUser.name} users={users} />
      </aside>

      <div className="chat-main">
        <div className="chat-main__header">
          <div>
            <p className="chat-main__label">Загальний чат</p>
            <h2>Повідомлення в реальному часі</h2>
          </div>
          <div className={`status-badge status-badge--${connectionState}`}>
            {connectionState === 'connected'
              ? 'Онлайн'
              : connectionState === 'connecting'
                ? 'Підключення'
                : 'Проблема зі з’єднанням'}
          </div>
        </div>

        {errorMessage ? <div className="chat-alert">{errorMessage}</div> : null}

        <MessageList currentUserName={currentUser.name} messages={messages} />
        <MessageInput
          disabled={connectionState !== 'connected'}
          onSendMessage={onSendMessage}
        />
      </div>
    </section>
  );
}

export default ChatWindow;
