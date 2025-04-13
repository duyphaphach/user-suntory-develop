FROM node:20

ARG ENV_FILE=.env.development
WORKDIR /usr/src/app

# Copy package files
COPY package.json ./

# Install dependencies
RUN npm install --legacy-peer-deps
RUN npm i -g env-cmd

# Bundle app source
COPY . .

# Sử dụng env-cmd trực tiếp với file môi trường
RUN env-cmd -f ${ENV_FILE} npm run build

# Start với file env tương ứng
CMD ["env-cmd", "-f", "${ENV_FILE}", "npm", "start"]