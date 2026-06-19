import { AlertCircle, Clock, FileQuestion, ImageOff } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const problems = [
  {
    icon: Clock,
    title: "The work gets done. The content never happens.",
    description:
      "Local businesses finish real jobs every day, but the proof disappears because nobody has time to write posts.",
  },
  {
    icon: FileQuestion,
    title: "Generic AI content does not sound real.",
    description:
      "Most AI tools create vague filler. Local customers trust specific stories, real problems, and visible proof.",
  },
  {
    icon: ImageOff,
    title: "Photos and reviews sit unused.",
    description:
      "Every job photo, customer review, and FAQ could become content. Most businesses leave that asset buried.",
  },
  {
    icon: AlertCircle,
    title: "Consistency breaks under daily pressure.",
    description:
      "Owners know they should post. Then calls, crews, invoices, estimates, and emergencies take over.",
  },
];

export function ProblemSection() {
  return (
    <section className="border-b bg-muted/30 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            The real problem
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            Local businesses do not need more content ideas. They need a system.
          </h2>

          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            The best content is already inside the business: jobs completed,
            problems solved, reviews earned, questions answered, and customers
            helped. LocalProof turns that real activity into trust-building
            content.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {problems.map((problem) => {
            const Icon = problem.icon;

            return (
              <Card key={problem.title} className="bg-background">
                <CardHeader>
                  <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-muted">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle className="text-lg">{problem.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {problem.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
