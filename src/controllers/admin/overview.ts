import type { Request, Response } from "express";
import prisma from "../../utils/dbConfig";

export async function stats(_req: Request, res: Response) {
  try {
    const [totalMembers, totalClubs, pendingPayments] = await Promise.all([
      prisma.user.count(),
      prisma.club.count(),
      Promise.resolve(33),
    ]);

    res.json({
      totalMembers,
      pendingPayments,
      totalClubs,
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    res.status(500).json({ error: "An error occurred while fetching stats." });
  }
}

export async function GetRevenueChartData(_req: Request, res: Response) {
  try {
    const data = await prisma.payment.groupBy({
      by: "month",
      _sum: { amount: true },
    });

    res.json({
      data: data,
    });
  } catch (error) {
    console.error("Error fetching revenue chart data:", error);
    res
      .status(500)
      .json({ error: "An error occurred while fetching revenue chart data." });
  }
}
