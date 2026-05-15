# Cham

Sistema web de Help Desk e gerenciamento de chamados de TI.

## Estrutura

- `backend/`: API Node.js com Express, Prisma e PostgreSQL.
- `frontend/`: aplicação React com Vite e Tailwind CSS.

## Como rodar

1. Suba o PostgreSQL:

```bash
docker compose up -d
```

2. Revise `backend/.env`, se necessario.
3. Prepare o banco:

```bash
cd backend
npx prisma migrate dev
npm run db:seed
```

4. Execute o backend:

```bash
cd backend
npm run dev
```

5. Execute o frontend em outro terminal:

```bash
cd frontend
npm run dev
```

## Acessos de teste

- Administrador: `admin@cham.local` / `admin123`
- Tecnico: `tecnico@cham.local` / `tecnico123`
- Requerente: `usuario@cham.local` / `usuario123`
