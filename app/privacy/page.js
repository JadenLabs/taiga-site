import { Markdown } from "@/app/lib/markdown";
import { PRIVACY_MD } from "@/app/lib/legal";

export const dynamic = "force-static";

export const metadata = {
  title: "Privacy Policy",
  description: "The Privacy Policy for the Taiga Discord bot and website.",
};

export default function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <Markdown source={PRIVACY_MD} />
    </article>
  );
}
