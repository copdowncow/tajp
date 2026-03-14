# Деплой Taj Paintball

## 1. Supabase
1. Создать аккаунт на supabase.com
2. Новый проект → запомнить URL и anon key и service_role key
3. SQL Editor → выполнить supabase/migrations/001_init.sql
4. SQL Editor → выполнить supabase/seed/seed.sql

## 2. Telegram Bot
1. Написать @BotFather в Telegram
2. /newbot → дать имя → получить токен
3. Написать /start боту
4. Узнать свой chat_id через @userinfobot

## 3. Backend на Railway
1. railway.app → New Project → GitHub Repo
2. Выбрать папку /backend
3. Добавить переменные из .env.example
4. Deploy → получить URL типа https://taj-api.railway.app

## 4. Frontend на Vercel  
1. vercel.com → New Project → GitHub Repo
2. Root Directory: frontend
3. Добавить переменные:
   NEXT_PUBLIC_SUPABASE_URL = ...
   NEXT_PUBLIC_SUPABASE_ANON_KEY = ...
   NEXT_PUBLIC_API_URL = https://taj-api.railway.app
4. Deploy

## 5. Создать администратора
После деплоя бэкенда:
cd backend
npm run create-admin

## 6. Войти в админ-панель
https://ваш-сайт.vercel.app/admin
Логин: admin (или из .env)
Пароль: TajPaintball2024! (или из .env)
