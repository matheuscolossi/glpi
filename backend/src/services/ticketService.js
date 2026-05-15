import prisma from "../config/prisma.js";
import { createHttpError } from "../utils/errorResponse.js";

const ticketInclude = {
  requester: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true
    }
  },
  technician: {
    select: {
      id: true,
      name: true,
      email: true,
      role: true
    }
  },
  followUps: {
    orderBy: {
      createdAt: "asc"
    },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          role: true
        }
      }
    }
  }
};

export function buildTicketAccessFilter(user) {
  // Regra central de RBAC dos chamados: cada perfil recebe apenas o recorte que pode consultar.
  if (user.role === "ADMIN") {
    return {};
  }

  if (user.role === "TECHNICIAN") {
    return {
      OR: [
        { technicianId: user.id },
        { technicianId: null }
      ]
    };
  }

  return { requesterId: user.id };
}

export async function findTicketUserCanAccess(ticketId, user) {
  const ticket = await prisma.ticket.findFirst({
    where: {
      id: ticketId,
      ...buildTicketAccessFilter(user)
    },
    include: ticketInclude
  });

  if (!ticket) {
    throw createHttpError(404, "Chamado nao encontrado ou sem permissao de acesso.");
  }

  return ticket;
}

export async function ensureTechnicianExists(technicianId) {
  if (!technicianId) {
    return;
  }

  const technician = await prisma.user.findFirst({
    where: {
      id: technicianId,
      role: {
        in: ["TECHNICIAN", "ADMIN"]
      },
      isActive: true
    }
  });

  if (!technician) {
    throw createHttpError(400, "Tecnico informado nao existe ou nao esta ativo.");
  }
}

export { ticketInclude };
