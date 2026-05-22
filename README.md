# Biblioteca

Sistema de gestión de biblioteca con CRUD de libros, usuarios y alquileres.

## Requisitos

- [.NET 10 SDK](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org)

## Levantar el proyecto

### 1. Backend

```bash
cd Biblioteca
dotnet run --launch-profile http
```

Queda corriendo en `http://localhost:5104`. El Swagger está en `http://localhost:5104/swagger`.

La base de datos es en memoria — no hace falta instalar nada. Los datos se resetean cada vez que se reinicia el servidor.

### 2. Frontend

```bash
cd Biblioteca.Front
npm install
npm run dev
```

Queda en `http://localhost:54160`.

## Credenciales por defecto

```
Usuario: admin
Contraseña: admin
```
