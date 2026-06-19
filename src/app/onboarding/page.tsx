import { BusinessOnboardingForm } from "@/components/onboarding/business-onboarding-form";
import { SiteFooter } from "@/components/marketing/site-footer";
import { SiteHeader } from "@/components/marketing/site-header";
import { Badge } from "@/components/ui/badge";

export default function OnboardingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />

      <section className="border-b bg-muted/30 px-6 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <Badge variant="secondary" className="mb-5 rounded-full px-4 py-1.5">
            Business memory
          </Badge>

          <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
            Teach LocalProof your business once.
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
            Your best content should sound like your business, your services,
            your market, and your customers. This profile becomes the foundation
            for every content pack you generate.
          </p>
        </div>
      </section>

      <section className="px-6 py-12">
        <BusinessOnboardingForm />
      </section>

      <SiteFooter />
    </main>
  );
}
