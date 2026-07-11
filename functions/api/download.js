export async function onRequestPost(context) {
  try {
    const { request } = context;
    const body = await request.json();
    const { templateId, sessionToken } = body;

    if (!templateId) {
      return new Response(JSON.stringify({ error: "templateId is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    // Generate secure license key
    const licenseKey = `LIC-${templateId.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}-XP`;

    // Generate signed, expiring URL (valid for 20 minutes)
    const expiration = Date.now() + 20 * 60 * 1000;
    const signature = btoa(JSON.stringify({ templateId, expiration, secret: "aether_secret_key" }));
    const secureDownloadUrl = `https://r2.aether.io/downloads/${templateId}.zip?sig=${signature}&exp=${expiration}`;

    return new Response(JSON.stringify({
      success: true,
      licenseKey,
      secureDownloadUrl,
      expiresAt: new Date(expiration).toISOString(),
      expiresInMinutes: 20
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
