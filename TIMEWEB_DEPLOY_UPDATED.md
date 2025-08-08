# Обновленная инструкция по размещению на Timeweb

## Проблема с минификацией
Next.js по умолчанию минифицирует HTML в одну строку, что может вызывать проблемы с некоторыми хостингами, включая Timeweb.

## Решение

### 1. Обновленная сборка проекта
\`\`\`bash
# Установите зависимости
npm install

# Соберите проект с форматированием
npm run deploy
\`\`\`

### 2. Что изменилось в конфигурации:
- ✅ Отключена минификация (`swcMinify: false`)
- ✅ Отключено сжатие (`compress: false`)
- ✅ Отключена оптимизация webpack для продакшена
- ✅ Добавлен скрипт форматирования HTML файлов

### 3. Структура файлов после сборки
После выполнения `npm run deploy` в папке `out` будут созданы читаемые файлы:

\`\`\`
out/
├── index.html          # Отформатированный HTML (не в одну строку!)
├── 404.html           # Страница ошибки 404
├── _next/             # Статические ресурсы
│   ├── static/        # CSS, JS файлы
│   └── ...
├── images/            # Изображения
├── favicon.ico        # Иконка сайта
├── robots.txt         # Файл для поисковых роботов
└── sitemap.xml        # Карта сайта
\`\`\`

### 4. Проверка файлов перед загрузкой
Откройте файл `out/index.html` в текстовом редакторе и убедитесь, что:
- ✅ HTML код разбит на строки
- ✅ Есть отступы и форматирование
- ✅ Файл читаемый

### 5. Размещение на Timeweb

#### Через файловый менеджер:
1. Войдите в панель управления Timeweb
2. Перейдите в "Файловый менеджер"
3. Откройте папку `public_html`
4. **ВАЖНО**: Удалите все старые файлы из корня
5. Загрузите ВСЕ содержимое папки `out`
6. Проверьте, что `index.html` в корне и читаемый

#### Через FTP:
1. Подключитесь по FTP
2. Очистите корневую папку сайта
3. Загрузите все файлы из `out`
4. Установите права доступа 644 для файлов, 755 для папок

### 6. Дополнительные настройки для Timeweb

#### Создайте файл .htaccess в корне:
```apache
RewriteEngine On

# Перенаправление на HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Обработка маршрутов
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Кэширование
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/html "access plus 1 hour"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/webp "access plus 1 year"
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
</IfModule>

# Сжатие
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE application/xml
</IfModule>
