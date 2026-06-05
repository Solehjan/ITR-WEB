# === ЭТАП 1: Сборка проекта ===
FROM node:20-alpine as build-stage
WORKDIR /app

# Копируем package.json и устанавливаем зависимости
COPY package*.json ./
RUN npm install

# Копируем весь остальной код и собираем проект
COPY . .
RUN npm run build

# === ЭТАП 2: Раздача через Nginx ===
FROM nginx:stable-alpine as production-stage

# Копируем собранные файлы из первого этапа в папку Nginx
COPY --from=build-stage /app/dist /usr/share/nginx/html

# Копируем наши настройки Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Открываем 80 порт
EXPOSE 80

# Запускаем сервер
CMD ["nginx", "-g", "daemon off;"]