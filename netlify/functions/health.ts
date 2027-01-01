export default async function handler(): Promise<Response> {
  return new Response(
    JSON.stringify({
      status: "ok",
      service: "enlastablas",
      timestamp: new Date().toISOString()
    }),
    {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    }
  );
}
