function createInMemoryChatStore() {
  const usersBySocketId = new Map();
  const messages = [];

  return {
    addUser(socketId, name) {
      const normalizedName = name.trim();
      const user = {
        id: socketId,
        name: normalizedName
      };

      usersBySocketId.set(socketId, user);

      return user;
    },

    removeUser(socketId) {
      const user = usersBySocketId.get(socketId) || null;

      if (user) {
        usersBySocketId.delete(socketId);
      }

      return user;
    },

    getUser(socketId) {
      return usersBySocketId.get(socketId) || null;
    },

    hasUserName(name) {
      const normalizedName = name.trim().toLowerCase();

      return Array.from(usersBySocketId.values()).some(
        (user) => user.name.toLowerCase() === normalizedName
      );
    },

    getUsers() {
      return Array.from(usersBySocketId.values()).sort((left, right) =>
        left.name.localeCompare(right.name, 'uk')
      );
    },

    addMessage(message) {
      messages.push(message);
      return message;
    },

    getMessages() {
      return [...messages];
    }
  };
}

module.exports = {
  createInMemoryChatStore
};
