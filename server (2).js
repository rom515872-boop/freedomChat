const express = require('express');
const expressWs = require('express-ws');
const path = require('path');

const app = express();
// Инициализация WebSocket поддержки для Express
expressWs(app);

const PORT = process.env.PORT || 3000;

// Раздаём статические файлы (наш index.html)
app.use(express.static(path.join(__dirname, '/')));

// --- WebSocket endpoint для реального времени ---
app.ws('/ws', (ws, req) => {
    console.log('✅ Новый WebSocket подключен!');

    // Обработка входящих сообщений от клиента
    ws.on('message', (msg) => {
        console.log('Получено:', msg.toString());
        // Отправляем сообщение обратно всем подключенным клиентам
        // (В реальном проекте здесь нужна логика адресации)
        ws.send(Эхо: ${msg});
    });

    ws.on('close', () => {
        console.log('❌ WebSocket отключен');
    });
});

// --- HTTP endpoint для проверки работы сервера ---
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(✅ Сервер запущен: http://localhost:${PORT});
});