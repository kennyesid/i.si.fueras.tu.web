export function trackEvent(eventName: string, payload?: Record<string, unknown>) {
  if (typeof window !== "undefined") {
    console.info("[Analytics]", eventName, payload ?? {});
  }
}
