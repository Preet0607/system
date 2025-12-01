
FROM node:18-alpine
WORKDIR /app
COPY backend/package*.json ./backend/
RUN cd backend && npm install --production
COPY . .
WORKDIR /app/backend
ENV NODE_ENV=production
EXPOSE 4000
CMD ["node","server.js"]
