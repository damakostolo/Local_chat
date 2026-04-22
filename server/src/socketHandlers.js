function registerChatHandlers({ io, socket, chatStore }) {
  socket.on('join_chat', (payload, ack = () => {}) => {
    const name = typeof payload?.name === 'string' ? payload.name.trim() : '';

    if (!name) {
      ack({
        ok: false,
        error: 'Введіть ім’я перед входом у чат.'
      });
      return;
    }

    if (chatStore.hasUserName(name)) {
      ack({
        ok: false,
        error: 'Користувач із таким ім’ям уже підключений.'
      });
      return;
    }

    const user = chatStore.addUser(socket.id, name);
    const systemMessage = createSystemMessage(`${user.name} приєднався до чату.`);

    chatStore.addMessage(systemMessage);

    ack({ ok: true, user });

    socket.emit('chat_state', {
      currentUser: user,
      users: chatStore.getUsers(),
      messages: chatStore.getMessages()
    });

    socket.broadcast.emit('message_received', systemMessage);
    io.emit('users_updated', chatStore.getUsers());
  });

  socket.on('send_message', (payload, ack = () => {}) => {
    const user = chatStore.getUser(socket.id);
    const text = typeof payload?.text === 'string' ? payload.text.trim() : '';

    if (!user) {
      ack({
        ok: false,
        error: 'Спочатку потрібно увійти в чат.'
      });
      return;
    }

    if (!text) {
      ack({
        ok: false,
        error: 'Порожнє повідомлення не можна надіслати.'
      });
      return;
    }

    const message = createUserMessage(user.name, text);

    chatStore.addMessage(message);
    ack({ ok: true, message });
    io.emit('message_received', message);
  });

  socket.on('disconnect', () => {
    const user = chatStore.removeUser(socket.id);

    if (!user) {
      return;
    }

    const systemMessage = createSystemMessage(`${user.name} покинув чат.`);

    chatStore.addMessage(systemMessage);

    socket.broadcast.emit('message_received', systemMessage);
    io.emit('users_updated', chatStore.getUsers());
  });
}

function createUserMessage(author, text) {
  return {
    id: createMessageId(),
    type: 'user',
    author,
    text,
    timestamp: new Date().toISOString()
  };
}

function createSystemMessage(text) {
  return {
    id: createMessageId(),
    type: 'system',
    author: 'system',
    text,
    timestamp: new Date().toISOString()
  };
}

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2, 10)}`;
}

module.exports = {
  registerChatHandlers
};
