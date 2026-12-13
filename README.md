# PulseBoard TS — Realtime Kanban Full-Stack (React + TypeScript + Node/NestJS)

![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6)
![React 18](https://img.shields.io/badge/React-18-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-20+-339933)
![WebSockets](https://img.shields.io/badge/WebSockets-Realtime-7c3aed)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED)

Tableau Kanban collaboratif temps réel pour équipes IT & Agile, construit en **TypeScript strict** (backend REST + WebSocket broadcast + frontend React typé + tests unitaires + CI/CD GitHub Actions).

## Architecture

```mermaid
flowchart LR
    C1["Client React TS #1"] <-->|REST + WS| API["PulseBoard Server\n(Node/TS · TicketService + EventBus)"]
    C2["Client React TS #2"] <-->|Live Broadcast| API
```

## Démarrage rapide

```bash
cd server && npm test && npm start
```

- **API REST :** `GET/POST/PATCH http://localhost:4010/api/tickets`
- **WebSocket / SSE live :** `http://localhost:4010/api/events`

## Auteur
**Akram Benlyazidi Hassani** — Ingénieur d'État IT (EMSI) · [LinkedIn](https://www.linkedin.com/in/akram-benlyazidihassani-639820455/) · [GitHub](https://github.com/akrambenlyazidihassani-create)
