# Project Management System

## Soft Deletes

Users and projects are never deleted to preserve historical timesheet and cost data.
Instead, entities are deactivated using status flags to maintain reporting integrity.

## Setup

- Create an `.env` based on [.env.example](.env.example).
- Ensure Postgres is running and credentials match `.env`.

## Commands

```bash
npm install
npx sequelize-cli db:migrate --config config/config.cjs
npx sequelize-cli db:seed:all --config config/config.cjs
npm run dev
```

## Notes

- Validation uses Joi via `validateBody` and module-specific schemas.
- sequelize-cli is configured via `config/config.cjs` and referenced by `models/index.js`.
