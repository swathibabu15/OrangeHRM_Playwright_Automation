FROM mcr.microsoft.com/playwright:v1.56.1-noble
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN node scripts/prepare.js
CMD ["npx", "playwright", "test"]
