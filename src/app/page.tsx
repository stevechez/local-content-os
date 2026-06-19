import {
  ArrowRight,
  CalendarDays,
  ImageIcon,
  Sparkles,
  Upload,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8">
        <nav className="flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight">
            Local Content OS
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost">Login</Button>
            <Button>Start Free</Button>
          </div>
        </nav>

        <div className="grid flex-1 items-center gap-12 py-20 md:grid-cols-2">
          <div>
            <Badge className="mb-6" variant="secondary">
              AI content engine for local businesses
            </Badge>

            <h1 className="max-w-3xl text-5xl font-bold tracking-tight md:text-6xl">
              Turn one job into a week of local content.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Upload a job photo, review, FAQ, or project note. Get ready-to-post
              content for Facebook, Instagram, Google Business Profile,
              LinkedIn, and email.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg">
                Create My First Post
                <ArrowRight className="ml-2 size-4" />
              </Button>

              <Button size="lg" variant="outline">
                See Sample Output
              </Button>
            </div>
          </div>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="size-5" />
                Content Generator
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="rounded-lg border bg-muted/40 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-medium">
                  <Upload className="size-4" />
                  Source
                </div>
                <p className="text-sm text-muted-foreground">
                  New garage door install. Before/after photos. Customer loved
                  the quiet opener and same-day service.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <FeatureCard icon={<ImageIcon />} label="Photo Post" />
                <FeatureCard icon={<CalendarDays />} label="7-Day Plan" />
                <FeatureCard icon={<Sparkles />} label="AI Caption" />
              </div>

              <div className="rounded-lg border p-4">
                <p className="text-sm font-medium">Generated Facebook Post</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Another same-day garage door upgrade completed in Santa Cruz.
                  The old opener was loud, slow, and unreliable. The new setup is
                  quiet, smooth, and ready for everyday use.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}

function FeatureCard({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="rounded-lg border p-3 text-sm">
      <div className="mb-2 text-muted-foreground [&_svg]:size-4">{icon}</div>
      <div className="font-medium">{label}</div>
    </div>
  );
}
