/** Site forms post to our own route, which checks Turnstile then forwards to Formspree. */
export const LEAD_ENDPOINT = "/api/lead";

function widgetId(form: HTMLFormElement) {
  return form.querySelector<HTMLElement>("[data-turnstile]")?.dataset.turnstileId;
}

/** Waits briefly for Turnstile to finish if the visitor was quicker than the check. */
async function waitForToken(form: HTMLFormElement, timeoutMs = 8000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const id = widgetId(form);
    const token = id ? window.turnstile?.getResponse(id) : undefined;
    if (token) return token;
    await new Promise((r) => setTimeout(r, 250));
  }
  return "";
}

/**
 * Sends a form's data to /api/lead with its Turnstile token, then resets the
 * widget (tokens work once). Resolves to the response; throws on network error.
 */
export async function submitLead(form: HTMLFormElement, data: FormData) {
  try {
    data.set("cf-turnstile-response", await waitForToken(form));
    return await fetch(LEAD_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
  } finally {
    const id = widgetId(form);
    if (id) window.turnstile?.reset(id);
  }
}
