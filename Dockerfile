# 一个多阶段构建. 前端为 vue , 后端为 go. 前端
FROM node:22-alpine AS fe-builder
WORKDIR /fe
COPY frontend /fe/
RUN npm config set registry https://registry.npmmirror.com \ 
    && npm i -g pnpm \ 
    && pnpm install \
    && pnpm build 

FROM golang:1.24-alpine AS app-builder
WORKDIR /app
COPY backend /app
COPY --from=fe-builder /fe/dist /app/api/dist
RUN CGO_ENABLED=0 go build -ldflags "-s -w" -trimpath -o /app/pansou /app/main.go

FROM alpine:3
COPY --from=app-builder /app/pansou /app/pansou
EXPOSE 8888
CMD ["/app/pansou"]