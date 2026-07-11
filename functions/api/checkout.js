export async function onRequestPost(context) {
  try {
    const { request } = context;
    const body = await request.json();
    const { templateId, coupon, price } = body;

    if (!templateId) {
      return new Response(JSON.stringify({ error: "templateId is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    let finalPrice = parseFloat(price || 19);
    let discountApplied = false;

    if (coupon && coupon.toUpperCase() === "AETHER20") {
      finalPrice = finalPrice * 0.8;
      discountApplied = true;
    }

    // Simulate secure transaction session ID
    const chargeId = "ch_" + Math.random().toString(36).substring(2, 15);
    const sessionToken = btoa(JSON.stringify({ chargeId, templateId, finalPrice, timestamp: Date.now() }));

    return new Response(JSON.stringify({
      success: true,
      message: "Payment successfully validated and charged",
      chargeId,
      originalPrice: price,
      finalPrice,
      discountApplied,
      sessionToken,
      receiptUrl: "https://stripe.com/receipt/simulated_" + chargeId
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
