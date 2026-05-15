import bcrypt from "bcryptjs";

import prisma from "../src/config/prisma.js";

async function upsertUser({ name, email, password, role }) {
  const passwordHash = await bcrypt.hash(password, 10);

  return prisma.user.upsert({
    where: { email },
    update: {
      name,
      passwordHash,
      role,
      isActive: true
    },
    create: {
      name,
      email,
      passwordHash,
      role
    }
  });
}

async function main() {
  const admin = await upsertUser({
    name: "Administrador",
    email: "admin@cham.local",
    password: "admin123",
    role: "ADMIN"
  });

  const technician = await upsertUser({
    name: "Tecnico Suporte",
    email: "tecnico@cham.local",
    password: "tecnico123",
    role: "TECHNICIAN"
  });

  const requester = await upsertUser({
    name: "Usuario Requerente",
    email: "usuario@cham.local",
    password: "usuario123",
    role: "REQUESTER"
  });

  const ticket = await prisma.ticket.upsert({
    where: {
      id: "00000000-0000-0000-0000-000000000001"
    },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000001",
      title: "Computador nao liga",
      description: "Ao pressionar o botao de energia, o computador nao apresenta nenhum sinal.",
      category: "HARDWARE",
      priority: "HIGH",
      status: "IN_PROGRESS",
      requesterId: requester.id,
      technicianId: technician.id
    }
  });

  await prisma.followUp.upsert({
    where: {
      id: "00000000-0000-0000-0000-000000000101"
    },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000101",
      message: "Chamado recebido. Vou verificar fonte e cabos de energia.",
      ticketId: ticket.id,
      authorId: technician.id
    }
  });

  console.log("Seed concluido.");
  console.log("Admin:", admin.email, "senha: admin123");
  console.log("Tecnico:", technician.email, "senha: tecnico123");
  console.log("Usuario:", requester.email, "senha: usuario123");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
