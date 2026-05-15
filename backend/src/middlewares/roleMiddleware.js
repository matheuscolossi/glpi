export function allowRoles(...allowedRoles) {
  return (request, response, next) => {
    if (!request.user) {
      return response.status(401).json({ message: "Usuario nao autenticado." });
    }

    if (!allowedRoles.includes(request.user.role)) {
      return response.status(403).json({ message: "Voce nao tem permissao para acessar este recurso." });
    }

    return next();
  };
}
