"use client";

import { useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { CalculatorIcon, RotateCcwIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  calculateCompound,
  validateCompound,
  type CompoundingFrequency,
} from "@/lib/compound-interest";

type FieldName = "initialDeposit" | "monthlyContribution" | "annualRatePercent" | "years";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const usdCompact = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

const initialValues: Record<FieldName, string> = {
  initialDeposit: "",
  monthlyContribution: "",
  annualRatePercent: "",
  years: "",
};

const initialTouched: Record<FieldName, boolean> = {
  initialDeposit: false,
  monthlyContribution: false,
  annualRatePercent: false,
  years: false,
};

const frequencyOptions: { value: CompoundingFrequency; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "monthly", label: "Monthly" },
  { value: "quarterly", label: "Quarterly" },
  { value: "annually", label: "Annually" },
];

const chartConfig = {
  contributed: { label: "Contributions", color: "var(--chart-2)" },
  interest: { label: "Interest", color: "var(--chart-4)" },
} satisfies ChartConfig;

/** Parses user input like "10,000" or " 7 " into a number (NaN if blank/invalid). */
function parse(value: string) {
  const cleaned = value.replace(/[,\s]/g, "");
  return cleaned === "" ? NaN : Number(cleaned);
}

export function CompoundInterestCalculator() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState(initialTouched);
  const [frequency, setFrequency] = useState<CompoundingFrequency>("monthly");

  const initialDeposit = parse(values.initialDeposit);
  const monthlyContribution = parse(values.monthlyContribution);
  const input = {
    // A blank deposit/contribution counts as 0, as long as the other one is filled in.
    initialDeposit: values.initialDeposit.trim() === "" ? 0 : initialDeposit,
    monthlyContribution: values.monthlyContribution.trim() === "" ? 0 : monthlyContribution,
    annualRatePercent: parse(values.annualRatePercent),
    years: parse(values.years),
    frequency,
  };
  const errors = validateCompound(input);
  const isValid = Object.keys(errors).length === 0;
  const result = isValid ? calculateCompound(input) : null;

  const chartData = result
    ? [
        { year: 0, contributed: input.initialDeposit, interest: 0 },
        ...result.yearly.map(({ year, contributed, interest }) => ({
          year,
          contributed: Math.round(contributed),
          interest: Math.round(interest),
        })),
      ]
    : [];

  const errorFor = (name: FieldName) =>
    touched[name] && errors[name] ? errors[name] : undefined;

  const update = (name: FieldName) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setValues((prev) => ({ ...prev, [name]: event.target.value }));

  const touch = (name: FieldName) => () =>
    setTouched((prev) => ({ ...prev, [name]: true }));

  const reset = () => {
    setValues(initialValues);
    setTouched(initialTouched);
    setFrequency("monthly");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Your savings</CardTitle>
            <CardDescription>Results update as you type.</CardDescription>
            <CardAction>
              <Button variant="ghost" size="sm" onClick={reset}>
                <RotateCcwIcon data-icon="inline-start" />
                Clear all
              </Button>
            </CardAction>
          </CardHeader>
          <CardContent>
            <form
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                setTouched({
                  initialDeposit: true,
                  monthlyContribution: true,
                  annualRatePercent: true,
                  years: true,
                });
              }}
            >
              <FieldGroup>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field data-invalid={!!errorFor("initialDeposit")}>
                    <FieldLabel htmlFor="initialDeposit">Initial deposit</FieldLabel>
                    <InputGroup>
                      <InputGroupAddon>
                        <InputGroupText>$</InputGroupText>
                      </InputGroupAddon>
                      <InputGroupInput
                        id="initialDeposit"
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="10,000"
                        value={values.initialDeposit}
                        onChange={update("initialDeposit")}
                        onBlur={touch("initialDeposit")}
                        aria-invalid={!!errorFor("initialDeposit")}
                      />
                    </InputGroup>
                    <FieldError>{errorFor("initialDeposit")}</FieldError>
                  </Field>

                  <Field data-invalid={!!errorFor("monthlyContribution")}>
                    <FieldLabel htmlFor="monthlyContribution">Monthly contribution</FieldLabel>
                    <InputGroup>
                      <InputGroupAddon>
                        <InputGroupText>$</InputGroupText>
                      </InputGroupAddon>
                      <InputGroupInput
                        id="monthlyContribution"
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="200"
                        value={values.monthlyContribution}
                        onChange={update("monthlyContribution")}
                        onBlur={touch("monthlyContribution")}
                        aria-invalid={!!errorFor("monthlyContribution")}
                      />
                    </InputGroup>
                    <FieldError>{errorFor("monthlyContribution")}</FieldError>
                  </Field>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <Field data-invalid={!!errorFor("annualRatePercent")}>
                    <FieldLabel htmlFor="annualRatePercent">Interest rate</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        id="annualRatePercent"
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="7"
                        value={values.annualRatePercent}
                        onChange={update("annualRatePercent")}
                        onBlur={touch("annualRatePercent")}
                        aria-invalid={!!errorFor("annualRatePercent")}
                      />
                      <InputGroupAddon align="inline-end">
                        <InputGroupText>% p.a.</InputGroupText>
                      </InputGroupAddon>
                    </InputGroup>
                    <FieldError>{errorFor("annualRatePercent")}</FieldError>
                  </Field>

                  <Field data-invalid={!!errorFor("years")}>
                    <FieldLabel htmlFor="years">Time period</FieldLabel>
                    <InputGroup>
                      <InputGroupInput
                        id="years"
                        inputMode="numeric"
                        autoComplete="off"
                        placeholder="20"
                        value={values.years}
                        onChange={update("years")}
                        onBlur={touch("years")}
                        aria-invalid={!!errorFor("years")}
                      />
                      <InputGroupAddon align="inline-end">
                        <InputGroupText>years</InputGroupText>
                      </InputGroupAddon>
                    </InputGroup>
                    <FieldError>{errorFor("years")}</FieldError>
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor="frequency">Compounding frequency</FieldLabel>
                  <Select
                    items={frequencyOptions}
                    value={frequency}
                    onValueChange={(value) => {
                      if (value) setFrequency(value);
                    }}
                  >
                    <SelectTrigger id="frequency" className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {frequencyOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>

        <Card className="bg-muted/30" aria-live="polite">
          {result ? (
            <>
              <CardHeader>
                <CardTitle className="text-lg">Your results</CardTitle>
                <CardDescription>
                  Your projected balance after {input.years}{" "}
                  {input.years === 1 ? "year" : "years"}, compounded {frequency}.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="text-sm text-muted-foreground">Final balance</span>
                  <span className="font-heading text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
                    {usd.format(result.finalBalance)}
                  </span>
                </div>
                <Separator />
                <div className="grid gap-6 sm:grid-cols-2">
                  {[
                    { label: "Total contributed", value: result.totalContributed },
                    { label: "Interest earned", value: result.interestEarned },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex flex-col gap-1">
                      <span className="text-sm text-muted-foreground">{label}</span>
                      <span className="font-heading text-xl font-semibold tabular-nums">
                        {usd.format(value)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="text-xs text-muted-foreground">
                Estimates only. Assumes a fixed rate and contributions at the end of each
                month. Actual returns may differ.
              </CardFooter>
            </>
          ) : (
            <Empty className="h-full">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <CalculatorIcon />
                </EmptyMedia>
                <EmptyTitle>Results shown here</EmptyTitle>
                <EmptyDescription>
                  Enter your deposit or monthly contribution, interest rate and time period
                  to see how your savings grow.
                </EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
        </Card>
      </div>

      {result ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Growth over time</CardTitle>
              <CardDescription>
                How your contributions and earned interest build up each year.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="aspect-auto h-80 w-full">
                <AreaChart data={chartData} margin={{ left: 4, right: 4 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="year"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(year) => `Yr ${year}`}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    width={56}
                    tickFormatter={(value) => usdCompact.format(value)}
                  />
                  <ChartTooltip
                    content={
                      <ChartTooltipContent
                        indicator="dot"
                        labelFormatter={(_, payload) => `Year ${payload?.[0]?.payload?.year}`}
                      />
                    }
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Area
                    dataKey="contributed"
                    type="monotone"
                    stackId="balance"
                    fill="var(--color-contributed)"
                    fillOpacity={0.4}
                    stroke="var(--color-contributed)"
                  />
                  <Area
                    dataKey="interest"
                    type="monotone"
                    stackId="balance"
                    fill="var(--color-interest)"
                    fillOpacity={0.4}
                    stroke="var(--color-interest)"
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Year-by-year breakdown</CardTitle>
              <CardDescription>Running totals at the end of each year.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="max-h-80 overflow-y-auto">
                <Table>
                  <TableHeader className="sticky top-0 bg-card">
                    <TableRow>
                      <TableHead>Year</TableHead>
                      <TableHead className="text-right">Contributed</TableHead>
                      <TableHead className="text-right">Interest</TableHead>
                      <TableHead className="text-right">Balance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.yearly.map(({ year, contributed, interest, balance }) => (
                      <TableRow key={year}>
                        <TableCell>{year}</TableCell>
                        <TableCell className="text-right tabular-nums">
                          {usd.format(contributed)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {usd.format(interest)}
                        </TableCell>
                        <TableCell className="text-right font-medium tabular-nums">
                          {usd.format(balance)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
