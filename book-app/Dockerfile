FROM node:20-alpine
WORKDIR /book-app
COPY package.json .
RUN npm install
COPY . .
CMD npm start