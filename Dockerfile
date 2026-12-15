FROM node:22-alpine
ARG BUILD_SHA=local
ENV BUILD_SHA=${BUILD_SHA}
RUN npm install -g pnpm@9.15.9
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml tsconfig.json ./
COPY app ./app
COPY .cogni ./.cogni
RUN pnpm install --frozen-lockfile && pnpm build
EXPOSE 3200
CMD ["node", "dist/server.js"]
