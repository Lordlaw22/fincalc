"use client";

import { useState } from "react";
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
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import {
  calculateMortgage,
  validateMortgage,
  type MortgageType,
} from "@/lib/mortgage";

type FieldName = "amount" | "annualRatePercent" | "termYears";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const initialValues: Record<FieldName, string> = {
  amount: "",
  annualRatePercent: "",
  termYears: "",
};

const initialTouched: Record<FieldName, boolean> = {
  amount: false,
  annualRatePercent: false,
  termYears: false,
};

const typeOptions: { value: MortgageType; title: string; description: string }[] = [
  {
    value: "repayment",
    title: "Repayment",
    description: "Pay off the loan and interest over the term.",
  },
  {
    value: "interest-only",
    title: "Interest only",
    description: "Pay just the interest; the loan is due at the end.",
  },
];

/** Parses user input like "300,000" or " 5.5 " into a number (NaN if blank/invalid). */
function parse(value: string) {
  const cleaned = value.replace(/[,\s]/g, "");
  return cleaned === "" ? NaN : Number(cleaned);
}

export function MortgageCalculator() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState(initialTouched);
  const [type, setType] = useState<MortgageType>("repayment");

  const input = {
    amount: parse(values.amount),
    annualRatePercent: parse(values.annualRatePercent),
    termYears: parse(values.termYears),
    type,
  };
  const errors = validateMortgage(input);
  const isValid = Object.keys(errors).length === 0;
  const result = isValid ? calculateMortgage(input) : null;

  const errorFor = (name: FieldName) =>
    touched[name] && errors[name] ? errors[name] : undefined;

  const update = (name: FieldName) => (event: React.ChangeEvent<HTMLInputElement>) =>
    setValues((prev) => ({ ...prev, [name]: event.target.value }));

  const touch = (name: FieldName) => () =>
    setTouched((prev) => ({ ...prev, [name]: true }));

  const reset = () => {
    setValues(initialValues);
    setTouched(initialTouched);
    setType("repayment");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Your mortgage</CardTitle>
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
              setTouched({ amount: true, annualRatePercent: true, termYears: true });
            }}
          >
            <FieldGroup>
              <Field data-invalid={!!errorFor("amount")}>
                <FieldLabel htmlFor="amount">Mortgage amount</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <InputGroupText>$</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput
                    id="amount"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="300,000"
                    value={values.amount}
                    onChange={update("amount")}
                    onBlur={touch("amount")}
                    aria-invalid={!!errorFor("amount")}
                  />
                </InputGroup>
                <FieldError>{errorFor("amount")}</FieldError>
              </Field>

              <div className="grid gap-6 sm:grid-cols-2">
                <Field data-invalid={!!errorFor("termYears")}>
                  <FieldLabel htmlFor="termYears">Mortgage term</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="termYears"
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="25"
                      value={values.termYears}
                      onChange={update("termYears")}
                      onBlur={touch("termYears")}
                      aria-invalid={!!errorFor("termYears")}
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupText>years</InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldError>{errorFor("termYears")}</FieldError>
                </Field>

                <Field data-invalid={!!errorFor("annualRatePercent")}>
                  <FieldLabel htmlFor="annualRatePercent">Interest rate</FieldLabel>
                  <InputGroup>
                    <InputGroupInput
                      id="annualRatePercent"
                      inputMode="decimal"
                      autoComplete="off"
                      placeholder="5.5"
                      value={values.annualRatePercent}
                      onChange={update("annualRatePercent")}
                      onBlur={touch("annualRatePercent")}
                      aria-invalid={!!errorFor("annualRatePercent")}
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupText>%</InputGroupText>
                    </InputGroupAddon>
                  </InputGroup>
                  <FieldError>{errorFor("annualRatePercent")}</FieldError>
                </Field>
              </div>

              <FieldSet>
                <FieldLegend variant="label">Mortgage type</FieldLegend>
                <RadioGroup
                  value={type}
                  onValueChange={(value) => setType(value as MortgageType)}
                  className="grid gap-3 sm:grid-cols-2"
                >
                  {typeOptions.map((option) => (
                    <FieldLabel key={option.value} htmlFor={`type-${option.value}`}>
                      <Field orientation="horizontal">
                        <RadioGroupItem value={option.value} id={`type-${option.value}`} />
                        <FieldContent>
                          <FieldTitle>{option.title}</FieldTitle>
                          <FieldDescription>{option.description}</FieldDescription>
                        </FieldContent>
                      </Field>
                    </FieldLabel>
                  ))}
                </RadioGroup>
              </FieldSet>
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
                {type === "repayment"
                  ? "Your fixed monthly payment to clear the loan by the end of the term."
                  : "Your monthly interest payment. The full loan amount is still owed at the end of the term."}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground">
                  {type === "repayment" ? "Monthly repayment" : "Monthly interest payment"}
                </span>
                <span className="font-heading text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
                  {usd.format(result.monthlyPayment)}
                </span>
              </div>
              <Separator />
              <div className="grid gap-6 sm:grid-cols-2">
                {[
                  { label: "Total repaid over the term", value: result.totalRepaid },
                  { label: "Total interest", value: result.totalInterest },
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
              Estimates only. Your lender&apos;s figures may differ due to fees and rounding.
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
                Enter your loan amount, term and interest rate to see your monthly
                repayments instantly.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </Card>
    </div>
  );
}
