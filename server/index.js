const http = require('http');
const os = require('os');
const express = require('express');
const cors = require('cors');
const { Server } = require('socket.io');
const { createInMemoryChatStore } = require('./src/chatStore');
const { registerChatHandlers } = require('./src/socketHandlers');

const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0';

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const chatStore = createInMemoryChatStore();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    users: chatStore.getUsers().length,
    messages: chatStore.getMessages().length
  });
});

app.get('/api/state', (req, res) => {
  res.json({
    users: chatStore.getUsers(),
    messages: chatStore.getMessages()
  });
});

io.on('connection', (socket) => {
  registerChatHandlers({ io, socket, chatStore });
});

server.listen(PORT, HOST, () => {
  const networkUrls = getNetworkUrls(PORT);

  console.log(`Chat server is running on http://localhost:${PORT}`);

  if (networkUrls.length > 0) {
    console.log('Available on local network:');
    networkUrls.forEach((url) => console.log(`- ${url}`));
  }
});

function getNetworkUrls(port) {
  const interfaces = os.networkInterfaces();
  const urls = [];

  Object.values(interfaces).forEach((networkInterface) => {
    (networkInterface || []).forEach((details) => {
      if (details.family === 'IPv4' && !details.internal) {
        urls.push(`http://${details.address}:${port}`);
      }
    });
  });

  return urls;
}
