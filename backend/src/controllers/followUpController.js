import prisma from "../config/prisma.js";
import { findTicketUserCanAccess } from "../services/ticketService.js";
import { createHttpError, sendErrorResponse } from "../utils/errorResponse.js";

export async function addFollowUp(request, response) {
  try {
    const { ticketId } = request.params;
    const { message } = request.body;

    if (!message) {
      throw createHttpError(400, "A mensagem do acompanhamento e obrigatoria.");
    }

    await findTicketUserCanAccess(ticketId, request.user);

    const followUp = await prisma.followUp.create({
      data: {
        message,
        ticketId,
        authorId: request.user.id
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
    });

    return response.status(201).json({ followUp });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel adicionar o acompanhamento.");
  }
}

export async function listFollowUps(request, response) {
  try {
    const { ticketId } = request.params;

    await findTicketUserCanAccess(ticketId, request.user);

    const followUps = await prisma.followUp.findMany({
      where: { ticketId },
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
    });

    return response.json({ followUps });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel listar os acompanhamentos.");
  }
}
