export const FORMSPREE_LEAD_ENDPOINT = "https://formspree.io/f/xqpklprd";
export const CLOUDFLARE_LEAD_ENDPOINT = "https://aethyl-dashboard.aethylglobal.workers.dev/api/leads";
export const CUSTOM_LEAD_INTAKE = process.env.NEXT_PUBLIC_AETHYL_LEAD_ENDPOINT?.trim() === CLOUDFLARE_LEAD_ENDPOINT;
