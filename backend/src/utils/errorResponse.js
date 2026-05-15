export function sendErrorResponse(response, error, fallbackMessage = "Erro interno do servidor.") {
  console.error(error);

  const statusCode = error.statusCode || 500;
  const message = error.message || fallbackMessage;

  return response.status(statusCode).json({ message });
}

export function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}
