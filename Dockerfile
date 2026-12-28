FROM node:26-bookworm-slim
WORKDIR /app

COPY . .
RUN npm ci \
 && DATABASE_URL=postgresql://build:build@localhost:5432/build npx prisma generate \
 && npm run build

ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "dist/main.js"]
