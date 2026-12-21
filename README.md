
# DevOps Task API

A simple single-tier Node.js REST API for practical DevOps learning.

## Requirements

- Node.js
- npm

## Installation

npm install

## Run

npm start

## Development

npm run dev

## Tests

npm test

## API endpoints

GET    /
GET    /health
GET    /api/tasks
GET    /api/tasks/:id
POST   /api/tasks
PUT    /api/tasks/:id
DELETE /api/tasks/:id

## Notes

Task data is stored in memory.
All tasks reset when the application restarts.

