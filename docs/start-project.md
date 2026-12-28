# Запустить frontend (Next.js)

npx nx run frontend:dev

# Запустить backend (NestJS)

npx nx run api:serve

# Запустить оба приложения

npx nx run-many -t dev,serve --projects=frontend,api
