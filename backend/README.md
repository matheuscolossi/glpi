# Backend

API do sistema Cham.

## Banco de dados

O schema Prisma fica em `prisma/schema.prisma`.

Copie `.env.example` para `.env` e ajuste a variável `DATABASE_URL` antes de rodar as migrations.

## Scripts

```bash
npm install
npm run prisma:migrate
npm run db:seed
npm run dev
```

## Usuarios criados pelo seed

- Administrador: `admin@cham.local` / `admin123`
- Tecnico: `tecnico@cham.local` / `tecnico123`
- Requerente: `usuario@cham.local` / `usuario123`

## Rotas principais

- `POST /auth/login`
- `POST /auth/register` - somente administrador
- `GET /auth/me`
- `GET /dashboard`
- `GET /tickets`
- `POST /tickets`
- `GET /tickets/:ticketId`
- `PATCH /tickets/:ticketId` - tecnico ou administrador
- `PATCH /tickets/:ticketId/assign` - tecnico ou administrador
- `GET /tickets/:ticketId/follow-ups`
- `POST /tickets/:ticketId/follow-ups`
- `GET /users/technicians` - tecnico ou administrador
