import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function FinalCtaSection() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-5xl rounded-3xl border bg-foreground px-6 py-16 text-center text-background shadow-xl md:px-12">
        <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
          Your next job can become your next week of content.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-background/75">
          Stop letting real work disappear. Turn completed jobs, reviews,
          photos, and FAQs into content that makes your business easier to
          trust.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" variant="secondary" className="h-12 px-6" asChild>
            <Link href="/onboarding">
              Start Building My Content Pack
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="h-12 border-background/20 bg-transparent px-6 text-background hover:bg-background hover:text-foreground"
            asChild
          >
            <Link href="/examples">View Example</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
