# Use a imagem oficial do Python
FROM python:3.12-slim

# Define o diretório de trabalho
WORKDIR /app

# Copia o arquivo de requisitos PRIMEIRO (para aproveitar o cache do Docker)
COPY requirements.txt .

# Instala as dependências listadas no arquivo
RUN pip install --no-cache-dir -r requirements.txt

# Copia o restante do código-fonte do backend para o container
COPY . .

# A porta 8000 será exposta
EXPOSE 8000