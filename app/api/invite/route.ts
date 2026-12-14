const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

/**
 * Apps Script answers 200 even when saving fails: our script reports { success: false }, and a crash
 * or a permission problem comes back as an HTML page. Only a JSON reply that reports no failure counts.
 */
function wasSaved(ok: boolean, body: string): boolean {
  if (!ok) return false;
  try {
    const result: unknown = JSON.parse(body);
    if (!result || typeof result !== "object" || Array.isArray(result)) return false;
    return !("success" in result && result.success !== true) && !("error" in result && result.error);
  } catch {
    return false;
  }
}

// Light format checks for the November homepage form (same rules as components/home-nov/behaviors.ts).
const looksLikeLink = (v: string) => /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}([\/?#][^\s]*)?$/i.test(v);
const looksLikeContact = (v: string) => {
  if (/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)) return true;
  const digits = v.replace(/\D/g, "");
  return /^\+?[\d\s().-]+$/.test(v) && digits.length >= 7 && digits.length <= 15;
};

export async function POST(request: Request) {
  try {
    let name = "";
    let email = "";
    let mobile = "";
    let links = "";
    let role: string[] = [];
    let earnings: string[] = [];
    let goals: string[] = [];
    let contact = "";
    let link = "";
    // Optional extras sent by the November homepage form and its demo-time picker.
    // Capped (500 characters, 2000 for the link) because they go straight into the Google Sheet.
    let audience = "";
    let slot = "";
    let slotText = "";
    let timezone = "";
    let source = "";

    const contentType = request.headers.get("content-type") || "";

    if (contentType.includes("application/json")) {
      const data = await request.json();
      name = String(data.name || "");
      email = String(data.email || "");
      mobile = String(data.mobile || "");
      links = String(data.links || "");
      contact = String(data.contact || "");
      link = String(data.link || "").slice(0, 2000);
      audience = String(data.audience || "").slice(0, 500);
      slot = String(data.slot || "").slice(0, 500);
      slotText = String(data.slot_text || "").slice(0, 500);
      timezone = String(data.timezone || "").slice(0, 500);
      source = String(data.source || "").slice(0, 500);
      role = Array.isArray(data.role) ? data.role : data.role ? [String(data.role)] : [];
      earnings = Array.isArray(data.earnings) ? data.earnings : data.earnings ? [String(data.earnings)] : [];
      goals = Array.isArray(data.goals) ? data.goals : data.goals ? [String(data.goals)] : [];
    } else {
      const formData = await request.formData();
      name = String(formData.get("name") || "");
      email = String(formData.get("email") || "");
      mobile = String(formData.get("mobile") || "");
      links = String(formData.get("links") || "");
      contact = String(formData.get("contact") || "");
      link = String(formData.get("link") || "").slice(0, 2000);
      role = formData.getAll("role").map(String).filter(Boolean);
      earnings = formData.getAll("earnings").map(String).filter(Boolean);
      goals = formData.getAll("goals").map(String).filter(Boolean);
    }

    const effectiveContact = (email || mobile || contact).trim();
    const effectiveLink = (links || link).trim();

    if (!effectiveContact && !name.trim()) {
      return Response.json(
        { success: false, error: "Missing required contact details" },
        { status: 400 }
      );
    }

    // Only the new form's fields are checked; the older early-access form (email, mobile, links) is left as it was.
    if ((contact.trim() && !looksLikeContact(contact.trim())) || (link.trim() && !looksLikeLink(link.trim()))) {
      return Response.json(
        { success: false, error: "Please add a valid link and an email or WhatsApp number" },
        { status: 400 }
      );
    }

    if (!webhookUrl) {
      console.warn("GOOGLE_SHEETS_WEBHOOK_URL is not configured.");
      // Never tell a real visitor their details were saved when there is nowhere to save them.
      if (process.env.NODE_ENV === "production") {
        throw new Error("GOOGLE_SHEETS_WEBHOOK_URL is not configured");
      }
      return Response.json({ success: true });
    }

    const params = new URLSearchParams();
    if (name.trim()) params.append("name", name.trim());
    if (email.trim()) params.append("email", email.trim());
    if (mobile.trim()) params.append("mobile", mobile.trim());
    if (effectiveContact) params.append("contact", effectiveContact);
    if (effectiveLink) params.append("link", effectiveLink);
    if (links.trim()) params.append("links", links.trim());
    if (role.length > 0) params.append("role", role.join(", "));
    if (earnings.length > 0) params.append("earnings", earnings.join(", "));
    if (goals.length > 0) params.append("goals", goals.join(", "));
    if (audience.trim()) params.append("audience", audience.trim());
    if (slot.trim()) params.append("slot", slot.trim());
    if (slotText.trim()) params.append("slot_text", slotText.trim());
    if (timezone.trim()) params.append("timezone", timezone.trim());
    if (source.trim()) params.append("source", source.trim());
    params.append("timestamp", new Date().toISOString());

    const response = await fetch(webhookUrl, {
      method: "POST",
      body: params,
      signal: AbortSignal.timeout(10_000),
    });

    const body = await response.text();
    if (!wasSaved(response.ok, body)) {
      // Log the script's reply so the cause shows in Vercel.
      console.error("Sheet webhook reply:", response.status, body.slice(0, 300));
      throw new Error("Webhook rejected submission");
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Invite submission failed:", error);
    return Response.json({ success: false, error: "Submission failed" }, { status: 502 });
  }
}
