import type { ReactNode } from "react";
import { EngineerCafeArt } from "@/components/illustrations/engineer-cafe";
import { MediScribeArt } from "@/components/illustrations/mediscribe";
import { SpeedRadarArt } from "@/components/illustrations/speed-radar";
import { SupportChatbotArt } from "@/components/illustrations/support-chatbot";

const illustrations: Record<string, ReactNode> = {
  "marketplace-support-chatbot": <SupportChatbotArt />,
  "ai-speed-radar-agent": <SpeedRadarArt />,
  mediscribe: <MediScribeArt />,
  "engineer-cafe": <EngineerCafeArt />,
};

export function ProjectVisual({ slug }: { slug: string }) {
  const illustration = illustrations[slug];
  if (!illustration) return null;
  return (
    <figure className="visual">
      {illustration}
      <figcaption>Illustration, not a screenshot</figcaption>
    </figure>
  );
}
