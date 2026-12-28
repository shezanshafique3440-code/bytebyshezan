import { getGuides } from "@/lib/guides";
import type { SearchEntry } from "@/lib/search";

export const dynamic = "force-static";

export async function GET() {
  const guides = await getGuides();
  return Response.json(
    guides.map(
      ({ slug, title, description, topic, sections }): SearchEntry => ({
        slug,
        title,
        description,
        topic: topic.name,
        sections,
      }),
    ),
  );
}
