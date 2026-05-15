import prisma from "../config/prisma.js";
import {
  buildTicketAccessFilter,
  ensureTechnicianExists,
  findTicketUserCanAccess,
  ticketInclude
} from "../services/ticketService.js";
import { createHttpError, sendErrorResponse } from "../utils/errorResponse.js";

const allowedCategories = ["HARDWARE", "SOFTWARE", "QUESTION", "NETWORK", "ACCESS", "OTHER"];
const allowedPriorities = ["LOW", "MEDIUM", "HIGH"];
const allowedStatuses = ["NEW", "IN_PROGRESS", "PENDING", "SOLVED", "CLOSED"];

function getStatusDatesForUpdate(status) {
  const now = new Date();

  if (status === "SOLVED") {
    return { solvedAt: now };
  }

  if (status === "CLOSED") {
    return { closedAt: now };
  }

  return {};
}

export async function listTickets(request, response) {
  try {
    const { status, priority } = request.query;

    const where = {
      ...buildTicketAccessFilter(request.user)
    };

    if (status) {
      if (!allowedStatuses.includes(status)) {
        throw createHttpError(400, "Status invalido.");
      }

      where.status = status;
    }

    if (priority) {
      if (!allowedPriorities.includes(priority)) {
        throw createHttpError(400, "Prioridade invalida.");
      }

      where.priority = priority;
    }

    const tickets = await prisma.ticket.findMany({
      where,
      orderBy: {
        createdAt: "desc"
      },
      include: {
        requester: {
          select: { id: true, name: true, email: true }
        },
        technician: {
          select: { id: true, name: true, email: true }
        }
      }
    });

    return response.json({ tickets });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel listar os chamados.");
  }
}

export async function getTicketById(request, response) {
  try {
    const ticket = await findTicketUserCanAccess(request.params.ticketId, request.user);

    return response.json({ ticket });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel buscar o chamado.");
  }
}

export async function createTicket(request, response) {
  try {
    const { title, description, category, priority } = request.body;

    if (!title || !description || !category) {
      throw createHttpError(400, "Titulo, descricao e categoria sao obrigatorios.");
    }

    if (!allowedCategories.includes(category)) {
      throw createHttpError(400, "Categoria invalida.");
    }

    if (priority && !allowedPriorities.includes(priority)) {
      throw createHttpError(400, "Prioridade invalida.");
    }

    const ticket = await prisma.ticket.create({
      data: {
        title,
        description,
        category,
        priority: priority || "MEDIUM",
        requesterId: request.user.id
      },
      include: ticketInclude
    });

    return response.status(201).json({ ticket });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel criar o chamado.");
  }
}

export async function updateTicket(request, response) {
  try {
    const { ticketId } = request.params;
    const { title, description, category, priority, status } = request.body;

    await findTicketUserCanAccess(ticketId, request.user);

    if (category && !allowedCategories.includes(category)) {
      throw createHttpError(400, "Categoria invalida.");
    }

    if (priority && !allowedPriorities.includes(priority)) {
      throw createHttpError(400, "Prioridade invalida.");
    }

    if (status && !allowedStatuses.includes(status)) {
      throw createHttpError(400, "Status invalido.");
    }

    const updateData = {
      ...(title && { title }),
      ...(description && { description }),
      ...(category && { category }),
      ...(priority && { priority }),
      ...(status && { status }),
      ...(status && getStatusDatesForUpdate(status))
    };

    const ticket = await prisma.ticket.update({
      where: { id: ticketId },
      data: updateData,
      include: ticketInclude
    });

    return response.json({ ticket });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel atualizar o chamado.");
  }
}

export async function assignTicket(request, response) {
  try {
    const { ticketId } = request.params;
    const { technicianId } = request.body;

    if (!technicianId) {
      throw createHttpError(400, "Informe o tecnico responsavel.");
    }

    await ensureTechnicianExists(technicianId);
    await findTicketUserCanAccess(ticketId, request.user);

    const ticket = await prisma.ticket.update({
      where: { id: ticketId },
      data: {
        technicianId,
        status: "IN_PROGRESS"
      },
      include: ticketInclude
    });

    return response.json({ ticket });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel atribuir o chamado.");
  }
}
