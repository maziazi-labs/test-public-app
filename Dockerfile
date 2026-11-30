FROM mirror.gcr.io/library/node:22-alpine
WORKDIR /app
COPY index.js .
CMD ["node", "index.js"]
