# Taj Paintball — Полная система онлайн-бронирования

## Архитектура проекта

```
taj-paintball/
├── frontend/          # Next.js 14 — сайт + форма бронирования + админ-панель
├── backend/           # Node.js + Express — API + Telegram Bot
├── supabase/          # Миграции БД + начальные данные
└── docs/              # Документация
```

## Быстрый старт

### 1. База данных (Supabase)
1. Создайте проект на https://supabase.com
2. Скопируйте Project URL и anon key  
3. Выполните SQL из supabase/migrations/001_init.sql в редакторе Supabase SQL
4. Выполните supabase/seed/seed.sql

### 2. Telegram Bot
1. Создайте бота через @BotFather в Telegram
2. Получите токен
3. Получите ваш Telegram Chat ID через @userinfobot

### 3. Backend
```
cd backend
cp .env.example .env
npm install
npm run dev
```

### 4. Frontend
```
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

## Переменные окружения

Backend (.env):
PORT=4000
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_SERVICE_KEY=your_service_role_key
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_ADMIN_CHAT_ID=your_chat_id
JWT_SECRET=your_jwt_secret_32chars
ADMIN_LOGIN=admin
ADMIN_PASSWORD=your_secure_password
FRONTEND_URL=http://localhost:3000

Frontend (.env.local):
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_API_URL=http://localhost:4000
