import jwt from "jsonwebtoken";

import prisma from "../config/prisma.js";

export async function ensureAuthenticated(request, response, next) {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader) {
      return response.status(401).json({ message: "Token de autenticacao nao informado." });
    }

    const [, token] = authHeader.split(" ");

    if (!token) {
      return response.status(401).json({ message: "Token de autenticacao invalido." });
    }

    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

    const user = await prisma.user.findUnique({
      where: { id: decodedToken.userId }
    });

    if (!user || !user.isActive) {
      return response.status(401).json({ message: "Usuario nao autorizado." });
    }

    request.user = user;
    return next();
  } catch (error) {
    return response.status(401).json({ message: "Sessao invalida ou expirada." });
  }
}
