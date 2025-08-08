const fs = require('fs');
const path = require('path');

// Функция для форматирования HTML
function formatHTML(html) {
  return html
    .replace(/></g, '>\n<')
    .replace(/^\s+|\s+$/gm, '')
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n');
}

// Функция для обработки файлов
function processFiles(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      processFiles(filePath);
    } else if (file.endsWith('.html')) {
      console.log(`Форматирование: ${filePath}`);
      const content = fs.readFileSync(filePath, 'utf8');
      const formatted = formatHTML(content);
      fs.writeFileSync(filePath, formatted, 'utf8');
    }
  });
}

// Запуск обработки
const outDir = path.join(__dirname, '..', 'out');
if (fs.existsSync(outDir)) {
  console.log('Начинаем форматирование HTML файлов...');
  processFiles(outDir);
  console.log('Форматирование завершено!');
} else {
  console.log('Папка out не найдена. Сначала выполните сборку проекта.');
}
