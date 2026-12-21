import { campaignSuffix } from "@/lib/tracking";
import { createFileRoute, redirect } from "@tanstack/react-router";

// The existing site used /contact-us. Keep that URL working with a permanent redirect.
export const Route = createFileRoute("/contact-us")({
  beforeLoad: ({ location }) => {
    throw redirect({ href: "/contact" + campaignSuffix(location.searchStr), statusCode: 301 });
  },
});
