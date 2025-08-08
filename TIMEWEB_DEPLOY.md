# Инструкция по размещению на Timeweb

## Подготовка проекта для Timeweb

### 1. Сборка проекта
\`\`\`bash
# Установите зависимости
npm install

# Соберите проект для статического хостинга
npm run build
\`\`\`

### 2. Структура файлов после сборки
После выполнения `npm run build` в папке `out` будет создана следующая структура:
\`\`\`
out/
├── index.html          # Главная страница (обязательно в корне)
├── 404.html           # Страница ошибки 404
├── _next/             # Статические ресурсы Next.js
├── images/            # Изображения
└── favicon.ico        # Иконка сайта
\`\`\`

### 3. Размещение на Timeweb

#### Вариант 1: Через файловый менеджер
1. Войдите в панель управления Timeweb
2. Перейдите в раздел "Файловый менеджер"
3. Откройте папку `public_html` (или корневую папку вашего домена)
4. Загрузите ВСЕ содержимое папки `out` в корневую папку сайта
5. Убедитесь, что файл `index.html` находится в корне

#### Вариант 2: Через FTP
1. Подключитесь к серверу по FTP
2. Перейдите в корневую папку сайта (`public_html` или `/`)
3. Загрузите все файлы из папки `out`
4. Проверьте, что `index.html` в корне

### 4. Настройка домена
1. В панели управления Timeweb перейдите в "Домены"
2. Привяжите домен к папке с сайтом
3. Настройте SSL-сертификат (Let's Encrypt)

### 5. Проверка работы
После размещения проверьте:
- ✅ Сайт открывается по домену
- ✅ Все изображения загружаются
- ✅ Ссылки работают корректно
- ✅ Мобильная версия отображается правильно
- ✅ Контактные ссылки функционируют

### 6. Возможные проблемы и решения

#### Проблема: 404 ошибка при переходе по ссылкам
**Решение**: Убедитесь, что в корне есть файл `.htaccess` с правильными настройками

#### Проблема: Изображения не загружаются
**Решение**: Проверьте, что папка `images` загружена полностью

#### Проблема: Стили не применяются
**Решение**: Убедитесь, что папка `_next` загружена со всем содержимым

### 7. Обновление сайта
Для обновления сайта:
1. Внесите изменения в код
2. Выполните `npm run build`
3. Замените файлы на сервере содержимым новой папки `out`

### 8. Оптимизация для Timeweb
- Включите сжатие gzip в панели управления
- Настройте кэширование статических файлов
- Используйте CDN если доступно

## Техническая поддержка
При возникновении проблем:
1. Проверьте логи в панели управления Timeweb
2. Убедитесь, что все файлы загружены корректно
3. Обратитесь в техподдержку Timeweb с описанием проблемы
\`\`\`

```plaintext file=".htaccess"
# Настройки для Apache на Timeweb
RewriteEngine On

# Перенаправление на HTTPS (если SSL настроен)
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]

# Обработка маршрутов для SPA
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]

# Кэширование статических файлов
<IfModule mod_expires.c>
    ExpiresActive On
    
    # Изображения
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
    ExpiresByType image/gif "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/webp "access plus 1 year"
    ExpiresByType image/avif "access plus 1 year"
    ExpiresByType image/svg+xml "access plus 1 year"
    
    # CSS и JS
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType text/javascript "access plus 1 year"
    
    # Шрифты
    ExpiresByType font/woff2 "access plus 1 year"
    ExpiresByType font/woff "access plus 1 year"
    ExpiresByType font/ttf "access plus 1 year"
    
    # HTML файлы
    ExpiresByType text/html "access plus 1 hour"
</IfModule>

# Сжатие файлов
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
    AddOutputFilterByType DEFLATE image/svg+xml
</IfModule>

# Заголовки безопасности
<IfModule mod_headers.c>
    Header set X-Content-Type-Options nosniff
    Header set X-Frame-Options DENY
    Header set X-XSS-Protection "1; mode=block"
    Header set Referrer-Policy "strict-origin-when-cross-origin"
    
    # Кэш-контроль для статических файлов
    <FilesMatch "\.(css|js|png|jpg|jpeg|gif|webp|avif|woff2|woff|ttf|svg)$">
        Header set Cache-Control "public, max-age=31536000, immutable"
    </FilesMatch>
    
    # Кэш-контроль для HTML
    <FilesMatch "\.(html|htm)$">
        Header set Cache-Control "public, max-age=3600"
    </FilesMatch>
</IfModule>

# Защита от прямого доступа к системным файлам
<Files ~ "^\.">
    Order allow,deny
    Deny from all
</Files>

# Блокировка доступа к конфигурационным файлам
<FilesMatch "\.(json|md|txt|log)$">
    Order allow,deny
    Deny from all
</FilesMatch>

# Разрешить доступ к robots.txt и sitemap.xml
<FilesMatch "^(robots\.txt|sitemap\.xml)$">
    Order allow,deny
    Allow from all
</FilesMatch>
