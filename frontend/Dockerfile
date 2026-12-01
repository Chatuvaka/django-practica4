# Imagen base de Node.js para React + Vite
FROM node:20-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar archivos de dependencias e instalar paquetes
COPY package*.json ./
RUN npm install

# Copiar el código fuente del frontend
COPY . .

# Exponer el puerto de desarrollo de Vite
EXPOSE 5173

# Iniciar servidor escuchando en todas las interfaces (0.0.0.0)
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
