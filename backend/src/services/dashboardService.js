import { startOfMonth } from "../utils/dateUtils.js";
import { buildTicketAccessFilter } from "./ticketService.js";

function buildMyPendingTicketsFilter(user) {
  const pendingStatuses = ["NEW", "IN_PROGRESS", "PENDING"];

  if (user.role === "TECHNICIAN") {
    return {
      technicianId: user.id,
      status: {
        in: pendingStatuses
      }
    };
  }

  if (user.role === "REQUESTER") {
    return {
      requesterId: user.id,
      status: {
        in: pendingStatuses
      }
    };
  }

  return {
    status: {
      in: pendingStatuses
    }
  };
}

export function buildDashboardFilters(user) {
  const baseAccessFilter = buildTicketAccessFilter(user);
  const pendingStatuses = ["NEW", "IN_PROGRESS", "PENDING"];

  return {
    openTicketsFilter: {
      ...baseAccessFilter,
      status: {
        in: pendingStatuses
      }
    },
    // Admin acompanha tudo; tecnico acompanha sua fila; requerente acompanha seus proprios chamados.
    myPendingTicketsFilter: buildMyPendingTicketsFilter(user),
    solvedThisMonthFilter: {
      ...baseAccessFilter,
      status: "SOLVED",
      solvedAt: {
        gte: startOfMonth(new Date())
      }
    }
  };
}
