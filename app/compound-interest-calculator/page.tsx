import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, ChartLineIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CompoundInterestCalculator } from "./calculator";

export const metadata: Metadata = {
  title: "Compound Interest Calculator — FinCalc",
  description:
    "Project how your savings grow with compound interest, regular monthly contributions and daily, monthly, quarterly or annual compounding.",
};

export default function CompoundInterestCalculatorPage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-6 py-12">
      <div className="flex flex-col gap-4">
        <Button
          variant="ghost"
          size="sm"
          className="w-fit"
          nativeButton={false}
          render={<Link href="/" />}
        >
          <ArrowLeftIcon data-icon="inline-start" />
          Back to FinCalc
        </Button>
        <Badge variant="outline">
          <ChartLineIcon data-icon="inline-start" />
          Compound interest calculator
        </Badge>
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          How much could my savings grow?
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Enter your starting balance, regular contributions and interest rate to see your
          final balance and how much of it comes from interest.
        </p>
      </div>
      <CompoundInterestCalculator />
    </main>
  );
}
