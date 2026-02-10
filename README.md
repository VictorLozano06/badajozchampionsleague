# Liga Profesional BCL

Esta es la aplicación web para la Liga Profesional BCL.

## Requisitos Previos

1. Tener **Laragon** iniciado (Apache y MySQL).
2. Tener la base de datos `BCL` creada.

## Instalación

1. **Base de Datos**:
   - Importa el archivo `database/mysql.sql` en tu base de datos `BCL` (Crea las tablas).
   - Importa el archivo `database/seed_data.sql` para tener datos de prueba (Equipos, Partidos, etc).
   *Puedes usar PhpMyAdmin o HeidiSQL incluidos en Laragon.*

2. **Frontend (Cliente)**:
   - Abre una terminal en la carpeta `client`:
     ```bash
     cd client
     ```
   - Instala las dependencias (si no lo has hecho):
     ```bash
     npm install
     ```
   - Inicia el servidor de desarrollo:
     ```bash
     npm run dev
     ```

3. **Ver la App**:
   - Abre tu navegador en la URL que muestra la terminal (usualmente `http://localhost:5173`).

## Backend
El backend es PHP nativo y se sirve automáticamente a través de Laragon en:
`http://localhost/victor/ligaprueba/api`

Si tu URL de Laragon es diferente (ej. `ligaprueba.test`), por favor actualiza las URLs en `client/src/pages/Standings.jsx` y `client/src/pages/Matches.jsx`.
