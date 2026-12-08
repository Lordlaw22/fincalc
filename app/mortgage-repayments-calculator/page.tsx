import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, HouseIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MortgageCalculator } from "./calculator";

export const metadata: Metadata = {
  title: "Mortgage Repayments Calculator — FinCalc",
  description:
    "Work out your monthly mortgage repayments, total amount repaid and total interest for repayment and interest-only mortgages.",
};

export default function MortgageRepaymentsCalculatorPage() {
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
          <HouseIcon data-icon="inline-start" />
          Mortgage repayments calculator
        </Badge>
        <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
          How much will my mortgage cost each month?
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Enter your loan details to see your monthly payment, the total you&apos;ll repay
          and how much of that is interest.
        </p>
      </div>
      <MortgageCalculator />
    </main>
  );
}
