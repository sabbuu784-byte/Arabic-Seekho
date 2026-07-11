export async function onRequestPost(context) {
  try {
    const { request } = context;
    const body = await request.json();
    const { email, role } = body;

    if (!email) {
      return new Response(JSON.stringify({ error: "Email is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    // Simulate generating a JWT/magic link token
    const token = btoa(JSON.stringify({ email, role, exp: Date.now() + 86400000 }));

    return new Response(JSON.stringify({
      success: true,
      message: "Authentication successful via simulated magic link",
      user: { email, role },
      token
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Internal Server Error", message: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
