import { createServiceLandingRoute } from "@/lib/service-landing-route";

const route = createServiceLandingRoute({
  ns: "cloudApplicationDevelopment",
  path: "/cloud-application-development",
  leadSource: "Cloud Application Development Page Hero (WhatsApp)",
});

export const generateMetadata = route.generateMetadata;
export default route.Page;
