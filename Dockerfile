
# 1. Imagem base com Node.js
FROM node:22-alpine

# 2. Diretório de trabalho
WORKDIR /app

# 3. Copia os arquivos de dependências
COPY package*.json ./

# 4. Instala as dependências
RUN npm ci

# 5. Copia o restante do projeto
COPY . .

# 6. Documenta a porta da aplicação
EXPOSE 3000

# 7. Comando para iniciar a API
CMD ["npm", "start"]
