import { useEffect, useMemo, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { SERVER_URL } from './config';
import LoginForm from './components/LoginForm';
import ChatWindow from './components/ChatWindow';
import './styles/app.css';

const CONNECTION_LABELS = {
  idle: 'Очікування входу',
  connecting: 'Підключення...',
  connected: 'Підключено',
  disconnected: 'З’єднання втрачено',
  error: 'Помилка з’єднання'
};

function App() {
  const socketRef = useRef(null);
  const desiredNameRef = useRef('');
  const [currentUser, setCurrentUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [connectionState, setConnectionState] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isJoining, setIsJoining] = useState(false);

  useEffect(() => {
    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  const connectionLabel = useMemo(
    () => CONNECTION_LABELS[connectionState] || CONNECTION_LABELS.idle,
    [connectionState]
  );

  function handleLogin(name) {
    const normalizedName = name.trim();

    if (!normalizedName) {
      setErrorMessage('Введіть ім’я, щоб увійти в чат.');
      return;
    }

    desiredNameRef.current = normalizedName;
    setErrorMessage('');
    setIsJoining(true);
    setConnectionState('connecting');

    if (socketRef.current) {
      socketRef.current.disconnect();
    }

    const socket = io(SERVER_URL, {
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 5,
      timeout: 5000,
      transports: ['websocket', 'polling']
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setConnectionState('connected');

      socket.emit('join_chat', { name: desiredNameRef.current }, (response) => {
        if (!response?.ok) {
          setErrorMessage(response?.error || 'Не вдалося увійти в чат.');
          setIsJoining(false);
          setConnectionState('error');
          setCurrentUser(null);
          setUsers([]);
          socket.disconnect();
        }
      });
    });

    socket.on('chat_state', (state) => {
      setCurrentUser(state.currentUser);
      setUsers(Array.isArray(state.users) ? state.users : []);
      setMessages(Array.isArray(state.messages) ? state.messages : []);
      setIsJoining(false);
      setErrorMessage('');
    });

    socket.on('message_received', (message) => {
      setMessages((previousMessages) => [...previousMessages, message]);
    });

    socket.on('users_updated', (nextUsers) => {
      setUsers(Array.isArray(nextUsers) ? nextUsers : []);
    });

    socket.on('connect_error', () => {
      setConnectionState('error');
      setErrorMessage('Сервер недоступний. Перевірте IP-адресу та запуск backend.');
      setIsJoining(false);
    });

    socket.on('disconnect', (reason) => {
      if (reason === 'io client disconnect') {
        return;
      }

      setConnectionState('disconnected');
      setErrorMessage('З’єднання перервано. Клієнт намагається перепідключитися.');
    });
  }

  function handleSendMessage(text) {
    const socket = socketRef.current;

    if (!socket || !socket.connected) {
      setErrorMessage('Немає активного з’єднання із сервером.');
      return;
    }

    socket.emit('send_message', { text }, (response) => {
      if (!response?.ok) {
        setErrorMessage(response?.error || 'Не вдалося надіслати повідомлення.');
        return;
      }

      setErrorMessage('');
    });
  }

  return (
    <main className="app-shell">
      <div className="app-background" />
      <section className="app-panel">
        <header className="app-header">
          <div>
            <p className="app-kicker">Local Network Messenger</p>
            <h1>LAN Chat</h1>
          </div>
          <div className={`connection-pill connection-pill--${connectionState}`}>
            {connectionLabel}
          </div>
        </header>

        {!currentUser ? (
          <LoginForm
            errorMessage={errorMessage}
            isLoading={isJoining}
            onSubmit={handleLogin}
            serverUrl={SERVER_URL}
          />
        ) : (
          <ChatWindow
            connectionState={connectionState}
            currentUser={currentUser}
            errorMessage={errorMessage}
            messages={messages}
            onSendMessage={handleSendMessage}
            users={users}
          />
        )}
      </section>
    </main>
  );
}

export default App;
