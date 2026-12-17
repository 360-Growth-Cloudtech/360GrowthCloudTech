import { createServiceLandingRoute } from "@/lib/service-landing-route";

// TODO(Aman): add real range
// The pricing FAQ (messages/en/apiIntegration.json → faqs, "How much do API integration services
// cost?") lists cost factors only; add a typical price range per integration once confirmed.

const route = createServiceLandingRoute({
  ns: "apiIntegration",
  path: "/api-integration",
  leadSource: "API Integration Page Hero (WhatsApp)",
});

export const generateMetadata = route.generateMetadata;
export default route.Page;
