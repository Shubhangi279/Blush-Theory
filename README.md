# Cinematic World - Combined Project

This folder contains the original React frontend and Express/MongoDB backend in one parent folder. Application source files are kept as supplied; `node_modules` folders are omitted so dependencies can be installed cleanly.

## Folder structure
- `frontend/` — React + Vite application
- `backend/` — Express API and MongoDB connection

## Run the backend
1. Make sure MongoDB is installed and running locally.
2. Open a terminal in `backend`.
3. Run `npm install`.
4. Run `npm start`. The API listens on `http://localhost:9900`.

## Run the frontend
1. Open a second terminal in `frontend`.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open the local URL Vite prints.

The React user pages currently send requests to `http://localhost:9900/api/users`, matching the backend port. Both servers must be running for the user-list and add-user API actions to work.
