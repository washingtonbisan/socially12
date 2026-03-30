import { prisma } from "@/lib/prisma";

export async function GET() {
  const start = performance.now();

  // Check if database is reachable
  let dbStatus = "healthy";
  let dbResponseTime = 0;

  try {
    const dbStart = performance.now();
    await prisma.$queryRaw`SELECT 1`;
    dbResponseTime = Math.round(performance.now() - dbStart);
  } catch (error) {
    dbStatus = "unhealthy";
  }

  const totalTime = Math.round(performance.now() - start);

  return Response.json({
    status: dbStatus === "healthy" ? "healthy" : "degraded",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
    version: "1.0.0",
    platform: "NigStar Social Platform",
    services: {
      database: {
        status: dbStatus,
        responseTime: `${dbResponseTime}ms`,
      },
      api: {
        status: "healthy",
        responseTime: `${totalTime}ms`,
      },
    },
  });
}
