/**
 * Integration Boundaries for Future Production Connections.
 * Currently wired to local demonstration handlers so the prototype runs
 * completely offline/without live credentials or external mutations.
 */

export interface LeadSubmissionPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  region?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  source: "contact" | "quote" | "consultation" | "estimator" | "assistant";
}

export interface IntegrationResult {
  mode: "prototype-demonstration";
  referenceId: string;
  timestamp: string;
  note: string;
}

export async function submitLeadToCRM(
  payload: LeadSubmissionPayload
): Promise<IntegrationResult> {
  // Future boundary: POST to Zoho CRM / Headless WordPress REST endpoint / Email webhook
  await new Promise((resolve) => setTimeout(resolve, 450));
  const ref = `JX-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
  return {
    mode: "prototype-demonstration",
    referenceId: ref,
    timestamp: new Date().toISOString(),
    note: `Demonstration capture only for ${payload.name}. No live CRM sync or email dispatch occurred in this prototype.`,
  };
}

export function trackAnalyticsEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  // Future boundary: window.dataLayer.push({ event: eventName, ...params }) for GTM / GA4
  if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
    // Safe no-op telemetry boundary
    void eventName;
    void params;
  }
}

export interface CmsAdapter {
  provider: "local-typed-data" | "headless-wordpress";
  endpoint?: string;
}

export const CMS_CONFIG: CmsAdapter = {
  provider: "local-typed-data",
  endpoint: undefined,
};
