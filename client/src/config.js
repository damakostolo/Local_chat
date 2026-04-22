const browserHost = typeof window !== 'undefined' ? window.location.hostname : 'localhost';

export const SERVER_URL =
  import.meta.env.VITE_SERVER_URL || `http://${browserHost}:3001`;
