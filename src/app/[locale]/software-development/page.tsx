import { createServiceLandingRoute } from "@/lib/service-landing-route";

// TODO(Aman): add real range
// No price ranges exist in the codebase yet. The "How much does software development cost?"
// section (messages/en/softwareDevelopment.json → costGuide) and the first FAQ list cost factors
// only; add typical budget ranges there once they are confirmed.

const route = createServiceLandingRoute({
  ns: "softwareDevelopment",
  path: "/software-development",
  leadSource: "Software Development Page Hero (WhatsApp)",
});

export const generateMetadata = route.generateMetadata;
export default route.Page;
