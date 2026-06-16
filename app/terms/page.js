import { Markdown } from "@/app/lib/markdown";
import { TERMS_MD } from "@/app/lib/legal";

export const dynamic = "force-static";

export const metadata = {
  title: "Terms of Service",
  description: "The Terms of Service for the Taiga Discord bot and website.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <Markdown source={TERMS_MD} />
    </article>
  );
}
