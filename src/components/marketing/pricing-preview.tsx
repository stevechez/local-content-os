import { CheckCircle2 } from "lucide-react";

import { pricingPlans } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function PricingPreview() {
  return (
    <section id="pricing" className="border-b px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <Badge variant="secondary" className="mb-5 rounded-full">
            Simple pricing
          </Badge>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Start with consistency. Grow into a content engine.
          </h2>

          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            LocalProof is designed for businesses that need practical,
            trust-building content without hiring a full content team.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.name}
              className={
                plan.featured
                  ? "relative border-foreground shadow-xl"
                  : "shadow-sm"
              }
            >
              {plan.featured ? (
                <div className="absolute right-5 top-5">
                  <Badge>Best fit</Badge>
                </div>
              ) : null}

              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>

                <div className="mt-4 flex items-end gap-1">
                  <span className="text-5xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  <span className="pb-2 text-sm text-muted-foreground">
                    /mo
                  </span>
                </div>

                <p className="min-h-12 text-sm leading-6 text-muted-foreground">
                  {plan.description}
                </p>
              </CardHeader>

              <CardContent>
                <Button
                  className="w-full"
                  variant={plan.featured ? "default" : "outline"}
                >
                  Choose {plan.name}
                </Button>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-sm">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
