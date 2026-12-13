import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { GuardOffer } from "./components/GuardOffer";
import { setPrerenderPath } from "./lib/request-path";
import { ServiceLandingPage } from "./pages/ServiceLandingPage";

// Must match the service-route tree in main.tsx so the prerendered HTML can hydrate.
export function render(url: string): string {
  setPrerenderPath(url);
  return renderToString(
    <StrictMode>
      <ServiceLandingPage />
      <GuardOffer />
    </StrictMode>,
  );
}
