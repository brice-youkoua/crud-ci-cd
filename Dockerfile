FROM node:lts

WORKDIR /app

COPY package*.json ./
RUN npm install

# Copier tout le reste du projet
COPY . .

EXPOSE 3000
CMD ["node", "index.js"]
