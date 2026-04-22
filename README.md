# Local Chat

Готовий навчальний чат-додаток для локальної мережі з backend на Node.js + Express + Socket.IO і frontend на React.

## Структура

```text
Local_chat/
├─ server/
└─ client/
```

## Встановлення залежностей

```bash
cd server
npm install

cd ../client
npm install
```

## Запуск

### 1. Запуск сервера

```bash
cd server
npm run dev
```

або

```bash
cd server
npm start
```

### 2. Запуск клієнта

```bash
cd client
npm run dev
```

## Доступ у локальній мережі

Сервер слухає `0.0.0.0:3001`, а Vite-клієнт запускається з `--host 0.0.0.0`, тому інші пристрої у вашій мережі можуть підключатися за IP-адресою комп’ютера.

Приклад:

- сервер: `http://192.168.0.15:3001`
- клієнт: `http://192.168.0.15:5173`

## Де змінити адресу сервера

Файл:

`client/src/config.js`

За замовчуванням адреса формується так:

```js
export const SERVER_URL =
  import.meta.env.VITE_SERVER_URL || `http://${window.location.hostname}:3001`;
```

Можна:

1. Змінити значення напряму у файлі.
2. Або перед запуском клієнта задати змінну оточення:

```bash
set VITE_SERVER_URL=http://192.168.0.15:3001
npm run dev
```

## Приклад JSON-повідомлення

```json
{
  "id": "1713705600000-a1b2c3d4",
  "type": "user",
  "author": "Oksana",
  "text": "Привіт! Як справи?",
  "timestamp": "2026-04-21T12:45:00.000Z"
}
```
