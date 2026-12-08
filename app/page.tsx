import {
  ArrowRightIcon,
  CalculatorIcon,
  CalendarRangeIcon,
  ChartLineIcon,
  CoinsIcon,
  HouseIcon,
  PercentIcon,
  PiggyBankIcon,
  RepeatIcon,
  ShieldCheckIcon,
  SmartphoneIcon,
  ZapIcon,
} from "lucide-react";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

// Worked example: $300,000 loan at 5.5% over 25 years.
const mortgage = (() => {
  const principal = 300_000;
  const annualRate = 0.055;
  const years = 25;
  const r = annualRate / 12;
  const n = years * 12;
  const repayment = (principal * r) / (1 - Math.pow(1 + r, -n));
  const interestOnly = principal * r;
  const totalRepaid = repayment * n;
  return {
    principal,
    annualRate,
    years,
    repayment,
    interestOnly,
    totalRepaid,
    totalInterest: totalRepaid - principal,
  };
})();

// Worked example: $10,000 + $200/month at 7% p.a., compounded monthly, for 20 years.
const compound = (() => {
  const initial = 10_000;
  const monthly = 200;
  const annualRate = 0.07;
  const years = 20;
  const r = annualRate / 12;
  const n = years * 12;
  const growth = Math.pow(1 + r, n);
  const finalBalance = initial * growth + monthly * ((growth - 1) / r);
  const contributed = initial + monthly * n;
  return {
    initial,
    monthly,
    annualRate,
    years,
    finalBalance,
    contributed,
    interestEarned: finalBalance - contributed,
  };
})();

const mortgageFeatures = [
  {
    icon: CalculatorIcon,
    title: "Monthly repayments",
    description:
      "Enter your loan amount, term and interest rate to see exactly what you'll pay each month.",
  },
  {
    icon: RepeatIcon,
    title: "Repayment vs. interest-only",
    description:
      "Compare a capital-and-interest mortgage against an interest-only loan side by side.",
  },
  {
    icon: CoinsIcon,
    title: "Total cost of borrowing",
    description:
      "Understand the full amount repaid over the life of the loan, including total interest.",
  },
];

const compoundFeatures = [
  {
    icon: ChartLineIcon,
    title: "Growth projections",
    description:
      "See how your balance grows year by year as interest earns interest.",
  },
  {
    icon: CalendarRangeIcon,
    title: "Flexible compounding",
    description:
      "Model daily, monthly, quarterly or annual compounding to match your account.",
  },
  {
    icon: PiggyBankIcon,
    title: "Regular contributions",
    description:
      "Add recurring deposits and see how small, consistent savings add up.",
  },
];

const featureSections = [
  {
    id: "mortgage",
    icon: HouseIcon,
    eyebrow: "Mortgage repayments calculator",
    title: "Know what your home really costs",
    description:
      "Whether you're a first-time buyer or remortgaging, see your monthly payments and the true cost of your loan before you commit.",
    features: mortgageFeatures,
    href: "/mortgage-repayments-calculator",
    cta: "Open the mortgage calculator",
  },
  {
    id: "compound-interest",
    icon: ChartLineIcon,
    eyebrow: "Compound interest calculator",
    title: "Watch your savings snowball",
    description:
      "Project how your money grows over time with regular contributions and the compounding frequency that matches your account.",
    features: compoundFeatures,
    href: "/compound-interest-calculator",
    cta: "Open the compound interest calculator",
  },
];

const highlights = [
  {
    icon: ZapIcon,
    title: "Instant results",
    description: "Answers update as you type â€” no sign-up, no waiting.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Private by design",
    description: "Your numbers stay on your device. Nothing is stored or shared.",
  },
  {
    icon: SmartphoneIcon,
    title: "Works everywhere",
    description: "A responsive layout that's just as easy on mobile as desktop.",
  },
];

const faqs = [
  {
    question: "How is my monthly mortgage repayment calculated?",
    answer:
      "FinCalc uses the standard amortisation formula: your loan amount, monthly interest rate and number of monthly payments determine a fixed repayment that clears the balance by the end of the term.",
  },
  {
    question: "What's the difference between repayment and interest-only?",
    answer:
      "With a repayment mortgage, each payment covers interest and part of the loan, so you owe nothing at the end. With interest-only, you pay just the interest each month and still owe the full loan amount at the end of the term.",
  },
  {
    question: "What is compound interest?",
    answer:
      "Compound interest is interest calculated on both your original deposit and the interest you've already earned. Over time, this snowball effect can make your savings grow much faster than simple interest.",
  },
  {
    question: "Are the results financial advice?",
    answer:
      "No. FinCalc's results are estimates to help you plan. Speak to a qualified financial adviser or lender before making financial decisions.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2 font-heading font-semibold">
            <CalculatorIcon className="size-5" />
            FinCalc
          </a>
          <nav className="flex items-center gap-1">
            <Button variant="ghost" size="sm" nativeButton={false} render={<a href="#mortgage" />}>
              Mortgage
            </Button>
            <Button
              variant="ghost"
              size="sm"
              nativeButton={false}
              render={<a href="#compound-interest" />}
            >
              Compound interest
            </Button>
            <Button variant="ghost" size="sm" nativeButton={false} render={<a href="#faq" />}>
              FAQ
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        {/* Hero */}
        <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-24 text-center">
          <Badge variant="secondary">Two calculators. One simple app.</Badge>
          <h1 className="max-w-3xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Make confident money decisions in seconds
          </h1>
          <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
            Work out your mortgage repayments and see how your savings could grow with
            compound interest â€” all in one clean, fast, private calculator app.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" nativeButton={false} render={<Link href="/mortgage-repayments-calculator" />}>
              <HouseIcon data-icon="inline-start" />
              Calculate repayments
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={<Link href="/compound-interest-calculator" />}
            >
              <PercentIcon data-icon="inline-start" />
              Grow my savings
            </Button>
          </div>
        </section>

        {/* Preview tabs */}
        <section className="mx-auto w-full max-w-3xl px-6 pb-24">
          <Tabs defaultValue="mortgage">
            <TabsList className="mx-auto">
              <TabsTrigger value="mortgage">Mortgage repayments</TabsTrigger>
              <TabsTrigger value="compound">Compound interest</TabsTrigger>
            </TabsList>
            <TabsContent value="mortgage">
              <Card>
                <CardHeader>
                  <CardTitle>Example: buying your first home</CardTitle>
                  <CardDescription>
                    {currency.format(mortgage.principal)} borrowed at{" "}
                    {(mortgage.annualRate * 100).toFixed(1)}% over {mortgage.years} years
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 sm:grid-cols-3">
                  {[
                    { label: "Monthly repayment", value: currency.format(mortgage.repayment) },
                    { label: "Interest-only", value: `${currency.format(mortgage.interestOnly)}/mo` },
                    { label: "Total interest", value: currency.format(mortgage.totalInterest) },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col gap-1">
                      <span className="text-sm text-muted-foreground">{label}</span>
                      <span className="font-heading text-2xl font-semibold tabular-nums">{value}</span>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="text-muted-foreground">
                  Total repaid over the term: {currency.format(mortgage.totalRepaid)}
                </CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="compound">
              <Card>
                <CardHeader>
                  <CardTitle>Example: a long-term savings plan</CardTitle>
                  <CardDescription>
                    {currency.format(compound.initial)} plus {currency.format(compound.monthly)}
                    /month at {(compound.annualRate * 100).toFixed(0)}% p.a., compounded monthly, for{" "}
                    {compound.years} years
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-6 sm:grid-cols-3">
                  {[
                    { label: "Final balance", value: currency.format(compound.finalBalance) },
                    { label: "You contributed", value: currency.format(compound.contributed) },
                    { label: "Interest earned", value: currency.format(compound.interestEarned) },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col gap-1">
                      <span className="text-sm text-muted-foreground">{label}</span>
                      <span className="font-heading text-2xl font-semibold tabular-nums">{value}</span>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="text-muted-foreground">
                  Over half of the final balance comes from interest alone.
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </section>

        {/* Calculator feature sections */}
        {featureSections.map(({ id, icon: Icon, eyebrow, title, description, features, ...link }) => (
          <div key={id}>
            <Separator />
            <section id={id} className="mx-auto w-full max-w-6xl scroll-mt-14 px-6 py-24">
              <div className="mb-12 flex max-w-2xl flex-col gap-4">
                <Badge variant="outline">
                  <Icon data-icon="inline-start" />
                  {eyebrow}
                </Badge>
                <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                  {title}
                </h2>
                <p className="text-lg text-muted-foreground">{description}</p>
                {"href" in link && link.href ? (
                  <Button className="w-fit" nativeButton={false} render={<Link href={link.href} />}>
                    {link.cta}
                    <ArrowRightIcon data-icon="inline-end" />
                  </Button>
                ) : null}
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                {features.map(({ icon: FeatureIcon, title, description }) => (
                  <Card key={title}>
                    <CardHeader>
                      <FeatureIcon className="mb-2 size-6 text-primary" />
                      <CardTitle>{title}</CardTitle>
                      <CardDescription>{description}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        ))}

        {/* Highlights */}
        <section className="bg-muted/50">
          <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-20 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex flex-col gap-2">
                <Icon className="size-6 text-primary" />
                <h3 className="font-heading font-medium">{title}</h3>
                <p className="text-sm text-muted-foreground">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto w-full max-w-3xl scroll-mt-14 px-6 py-24">
          <h2 className="mb-8 text-center font-heading text-3xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
          <Accordion>
            {faqs.map(({ question, answer }) => (
              <AccordionItem key={question} value={question}>
                <AccordionTrigger>{question}</AccordionTrigger>
                <AccordionContent>{answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* CTA */}
        <section className="mx-auto w-full max-w-6xl px-6 pb-24">
          <Card className="items-center gap-4 px-6 py-12 text-center">
            <CardTitle className="text-2xl font-semibold">Ready to run the numbers?</CardTitle>
            <CardDescription className="max-w-md text-base">
              Pick a calculator and get your answer in seconds. Free, private, no account needed.
            </CardDescription>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" nativeButton={false} render={<Link href="/mortgage-repayments-calculator" />}>
                Mortgage calculator
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<Link href="/compound-interest-calculator" />}
              >
                Compound interest calculator
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </Card>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-sm text-muted-foreground sm:flex-row">
          <span>Â© 2026 FinCalc</span>
          <span>Results are estimates and not financial advice.</span>
        </div>
      </footer>
    </div>
  );
}
