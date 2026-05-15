import prisma from "../config/prisma.js";
import { sendErrorResponse } from "../utils/errorResponse.js";

export async function listTechnicians(request, response) {
  try {
    const technicians = await prisma.user.findMany({
      where: {
        role: {
          in: ["TECHNICIAN", "ADMIN"]
        },
        isActive: true
      },
      orderBy: {
        name: "asc"
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true
      }
    });

    return response.json({ technicians });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel listar os tecnicos.");
  }
}
