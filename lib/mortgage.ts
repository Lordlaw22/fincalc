export type MortgageType = "repayment" | "interest-only";

export type MortgageInput = {
  /** Loan amount (principal). Must be > 0. */
  amount: number;
  /** Annual interest rate as a percentage, e.g. 5.5 for 5.5%. Must be >= 0. */
  annualRatePercent: number;
  /** Loan term in years. Must be > 0. */
  termYears: number;
  type: MortgageType;
};

export type MortgageResult = {
  monthlyPayment: number;
  totalRepaid: number;
  totalInterest: number;
};

export type MortgageErrors = Partial<
  Record<"amount" | "annualRatePercent" | "termYears", string>
>;

export function validateMortgage(input: MortgageInput): MortgageErrors {
  const errors: MortgageErrors = {};
  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    errors.amount = "Enter a loan amount greater than 0.";
  }
  if (!Number.isFinite(input.annualRatePercent) || input.annualRatePercent < 0) {
    errors.annualRatePercent = "Enter an interest rate of 0 or more.";
  } else if (input.annualRatePercent > 100) {
    errors.annualRatePercent = "Enter an interest rate of 100% or less.";
  }
  if (!Number.isFinite(input.termYears) || input.termYears <= 0) {
    errors.termYears = "Enter a term greater than 0 years.";
  } else if (input.termYears > 50) {
    errors.termYears = "Enter a term of 50 years or less.";
  }
  return errors;
}

/**
 * Calculates monthly mortgage payments.
 *
 * - Repayment: standard amortisation, P·r / (1 − (1 + r)^−n).
 *   A 0% rate falls back to P / n.
 * - Interest-only: P·r each month, with the full principal repaid at the end
 *   of the term (included in totalRepaid).
 */
export function calculateMortgage(input: MortgageInput): MortgageResult {
  const { amount: principal, annualRatePercent, termYears, type } = input;
  const r = annualRatePercent / 100 / 12;
  const n = Math.round(termYears * 12);

  if (type === "interest-only") {
    const monthlyPayment = principal * r;
    const totalInterest = monthlyPayment * n;
    return {
      monthlyPayment,
      totalRepaid: totalInterest + principal,
      totalInterest,
    };
  }

  const monthlyPayment =
    r === 0 ? principal / n : (principal * r) / (1 - Math.pow(1 + r, -n));
  const totalRepaid = monthlyPayment * n;
  return {
    monthlyPayment,
    totalRepaid,
    totalInterest: totalRepaid - principal,
  };
}
