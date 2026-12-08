export type CompoundingFrequency = "daily" | "monthly" | "quarterly" | "annually";

/** Number of compounding periods per year for each frequency. */
export const periodsPerYear: Record<CompoundingFrequency, number> = {
  daily: 365,
  monthly: 12,
  quarterly: 4,
  annually: 1,
};

export type CompoundInput = {
  /** Starting balance. Must be >= 0. */
  initialDeposit: number;
  /** Amount added at the end of every month. Must be >= 0. */
  monthlyContribution: number;
  /** Annual interest rate as a percentage, e.g. 7 for 7%. Must be >= 0. */
  annualRatePercent: number;
  /** Whole number of years, 1–50. */
  years: number;
  frequency: CompoundingFrequency;
};

export type CompoundYear = {
  year: number;
  /** Cumulative amount paid in (initial deposit + contributions) by the end of the year. */
  contributed: number;
  /** Cumulative interest earned by the end of the year. */
  interest: number;
  /** Balance at the end of the year. */
  balance: number;
};

export type CompoundResult = {
  finalBalance: number;
  totalContributed: number;
  interestEarned: number;
  yearly: CompoundYear[];
};

export type CompoundErrors = Partial<
  Record<"initialDeposit" | "monthlyContribution" | "annualRatePercent" | "years", string>
>;

export function validateCompound(input: CompoundInput): CompoundErrors {
  const errors: CompoundErrors = {};
  const depositOk = Number.isFinite(input.initialDeposit) && input.initialDeposit >= 0;
  const contributionOk =
    Number.isFinite(input.monthlyContribution) && input.monthlyContribution >= 0;

  if (!depositOk) {
    errors.initialDeposit = "Enter an initial deposit of 0 or more.";
  }
  if (!contributionOk) {
    errors.monthlyContribution = "Enter a monthly contribution of 0 or more.";
  }
  if (depositOk && contributionOk && input.initialDeposit === 0 && input.monthlyContribution === 0) {
    errors.initialDeposit = "Enter an initial deposit or a monthly contribution.";
  }
  if (!Number.isFinite(input.annualRatePercent) || input.annualRatePercent < 0) {
    errors.annualRatePercent = "Enter an interest rate of 0 or more.";
  } else if (input.annualRatePercent > 100) {
    errors.annualRatePercent = "Enter an interest rate of 100% or less.";
  }
  if (!Number.isInteger(input.years) || input.years < 1) {
    errors.years = "Enter a whole number of years, at least 1.";
  } else if (input.years > 50) {
    errors.years = "Enter a term of 50 years or less.";
  }
  return errors;
}

/**
 * Projects a savings balance month by month.
 *
 * Interest is applied each month at the effective monthly rate equivalent to
 * the nominal annual rate compounded at the chosen frequency:
 * (1 + r/k)^(k/12) − 1. Contributions are added at the end of each month.
 * With monthly compounding this matches the standard future-value formula.
 */
export function calculateCompound(input: CompoundInput): CompoundResult {
  const { initialDeposit, monthlyContribution, annualRatePercent, years, frequency } = input;
  const k = periodsPerYear[frequency];
  const monthlyRate = Math.pow(1 + annualRatePercent / 100 / k, k / 12) - 1;

  let balance = initialDeposit;
  let contributed = initialDeposit;
  const yearly: CompoundYear[] = [];

  for (let year = 1; year <= years; year++) {
    for (let month = 0; month < 12; month++) {
      balance = balance * (1 + monthlyRate) + monthlyContribution;
      contributed += monthlyContribution;
    }
    yearly.push({ year, contributed, interest: balance - contributed, balance });
  }

  return {
    finalBalance: balance,
    totalContributed: contributed,
    interestEarned: balance - contributed,
    yearly,
  };
}
