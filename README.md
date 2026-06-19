# Pipelines System

Веб-система для построения и автоматизированного выполнения конвейеров задач в виде ориентированных графов.

![Граф задач](docs/screenshots/pipeline-editor.png)

## О проекте

Cистема позволяет пользователю визуально составлять цепочки задач для обработки данных в виде направленных ациклических графов, минимизируя необходимость написания кода. Для удобства пользователя было реализовано встроенное JSON-хранилище для сохранения результатов работы конвейеров. Система позволяет встраивать в конвейеры узлы для выполнения произвольных Python-скриптов и исполняемых файлов с изоляцией от серверной системы через механизмы ядра Linux. 

## Архитектура системы

![Архитектура системы](docs/diagrams/architecture.png)

Ядро системы состоит из трёх ключевых компонентов: планировщик, диспетчер и исполнитель. Взаимодействие с ядром осуществляется через асинхронную очередь задач, что позволяет унифицировать механизм запуска конвейеров и обеспечивает слабую связность компонентов системы.

## Стек технологий

**Backend:** Node.js, TypeScript, Express, PostgreSQL, Drizzle ORM, Awilix (DI)  
**Frontend:** React, TypeScript, TanStack Query, React Flow, Mantine UI, Zustand, Vite  
**Инфраструктура:** Docker, Docker Compose, Nginx, PM2

## Запуск локально

### Требования
- Node.js 24+
- PostgreSQL 18+
- Docker и Docker Compose


```
git clone https://github.com/rkv04/pipelines-system.git
cd pipelines-system

cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
# заполнить .env реальными значениями

docker compose -f backend/docker-compose.dev.yml up -d

cd backend
npm install
npm run db:migrate
npm run dev

# в отдельном терминале
cd frontend
npm install
npm run dev
```

## Автор

Kirill Rozhkov, 2026