import { NextResponse } from "next/server";
import client from "prom-client";

const register = new client.Registry();
client.collectDefaultMetrics({
  register,
});

const httpRequestCounter = new client.Counter({
  name: "nextjs_http_requests_total",
  help: "Total HTTP requests",

});
register.registerMetric(httpRequestCounter);

export async function GET() {
  httpRequestCounter.inc();

  const metrics = await register.metrics();

  return new NextResponse(metrics, {
    headers: {
      "Content-Type": register.contentType,
    },
  });
}