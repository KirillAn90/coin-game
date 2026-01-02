#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

try {
  const yargs = require('yargs');
} catch (err) {
  console.error('Ошибка: библиотека yargs не установлена!');
  console.error('Выполните: npm install yargs@17.7.1');
  process.exit(1);
}

const yargs = require('yargs');

const argv = yargs
  .usage('Использование: $0 -f <файл_лога>')
  .option('f', {
    alias: 'file',
    describe: 'Файл для логирования результатов',
    type: 'string',
    demandOption: true,
    nargs: 1
  })
  .help()
  .argv;

const logFile = argv.f || argv.file;
const logFilePath = path.resolve(logFile);

// Функция броска монеты
const rollCoin = () => Math.floor(Math.random() * 2) + 1;

// Запись в лог потоком
const logResult = (guess, result, outcome) => {
  const timestamp = new Date().toISOString();
  const logEntry = `${timestamp} | Угадано: ${guess} | Выпало: ${result} | Итог: ${outcome}\n`;
  const writeStream = fs.createWriteStream(logFilePath, { flags: 'a' });
  writeStream.write(logEntry);
  writeStream.end();
};

// Основной цикл игры
const startGame = () => {
  console.log('Игра "Орёл или решка"! Введите 1 (орёл) или 2 (решка). Для выхода — "q".');
  
  process.stdin.on('data', (data) => {
    const input = data.toString().trim();
    
    if (input === 'q') {
      console.log('Игра завершена.');
      process.exit(0);
    }
    
    const guess = parseInt(input, 10);
    if (guess !== 1 && guess !== 2) {
      console.log('Неверный ввод! Введите 1, 2 или "q".');
      return;
    }
    
    const result = rollCoin();
    const outcome = guess === result ? 'Победа!' : 'Поражение.';
    
    console.log(`Вы выбрали: ${guess}, выпало: ${result} — ${outcome}`);
    logResult(guess, result, outcome);
  });
};

startGame();
