import prisma from "../config/prisma.js";
import { buildDashboardFilters } from "../services/dashboardService.js";
import { sendErrorResponse } from "../utils/errorResponse.js";

export async function getDashboardMetrics(request, response) {
  try {
    const {
      openTicketsFilter,
      myPendingTicketsFilter,
      solvedThisMonthFilter
    } = buildDashboardFilters(request.user);

    const [openTicketsTotal, myPendingTicketsTotal, solvedThisMonthTotal] = await Promise.all([
      prisma.ticket.count({ where: openTicketsFilter }),
      prisma.ticket.count({ where: myPendingTicketsFilter }),
      prisma.ticket.count({ where: solvedThisMonthFilter })
    ]);

    return response.json({
      metrics: {
        openTicketsTotal,
        myPendingTicketsTotal,
        solvedThisMonthTotal
      }
    });
  } catch (error) {
    return sendErrorResponse(response, error, "Nao foi possivel carregar o dashboard.");
  }
}
