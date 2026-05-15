import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import prisma from "../config/prisma.js";
import { createHttpError, sendErrorResponse } from "../utils/errorResponse.js";

function buildUserResponse(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    createdAt: user.createdAt
  };
}

function createAuthToken(user) {
  return jwt.sign(
    {
      userId: user.id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "8h" }
  );
}

export async function register(request, response) {
  try {
    const { name, email, password, role } = request.body;

    if (!name || !email || !password) {
      throw createHttpError(400, "Nome, email e senha sao obrigatorios.");
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });

    if (existingUser) {
      throw createHttpError(409, "Ja existe um usuario cadastrado com este email.");
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: role || "REQUESTER"
      }
    });

    return response.status(201).json({
      user: buildUserResponse(user),
      token: createAuthToken(user)
    });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel cadastrar o usuario.");
  }
}

export async function login(request, response) {
  try {
    const { email, password } = request.body;

    if (!email || !password) {
      throw createHttpError(400, "Email e senha sao obrigatorios.");
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !user.isActive) {
      throw createHttpError(401, "Credenciais invalidas.");
    }

    const passwordIsValid = await bcrypt.compare(password, user.passwordHash);

    if (!passwordIsValid) {
      throw createHttpError(401, "Credenciais invalidas.");
    }

    return response.json({
      user: buildUserResponse(user),
      token: createAuthToken(user)
    });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel fazer login.");
  }
}

export async function getCurrentUser(request, response) {
  try {
    return response.json({ user: buildUserResponse(request.user) });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel buscar o usuario autenticado.");
  }
}
