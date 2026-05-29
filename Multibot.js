const mineflayer = require('mineflayer');

// Настройки подключения (из твоего скриншота)
const BOT_OPTIONS = {
    host: 'wearesmp.joinmc.world',
    port: 34038,
    version: '1.21.1'
};

const TOTAL_BOTS = 10;       // Сколько всего ботов запустить
const SPAWN_DELAY = 3000;    // Задержка между заходами ботов (3 секунды)

// Функция для создания одного бота
function spawnBot(index) {
    const botName = `AFK_Bot_${index}`;
    
    console.log(`[Система] Запуск бота ${botName}...`);
    
    const bot = mineflayer.createBot({
        ...BOT_OPTIONS,
        username: botName
    });

    // Обработка событий для контроля ситуации
    bot.on('spawn', () => {
        console.log(`[${botName}] Успешно зашел на сервер!`);
    });

    bot.on('chat', (username, message) => {
        // Чтобы боты не спамили друг другу, они просто слушают чат
        if (username === bot.username) return; 
    });

    bot.on('disconnect', (reason) => {
        console.log(`[${botName}] Отключен: ${JSON.stringify(reason)}`);
    });

    bot.on('error', (err) => {
        console.error(`[${botName}] Ошибка:`, err.message);
    });
}

// Цикл с задержкой, чтобы запускать ботов по очереди
for (let i = 1; i <= TOTAL_BOTS; i++) {
    setTimeout(() => {
        spawnBot(i);
    }, (i - 1) * SPAWN_DELAY);
}
