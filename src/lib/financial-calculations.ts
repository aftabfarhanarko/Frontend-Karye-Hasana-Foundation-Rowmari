import type { FinancialLedgerItem } from "@/types/api";

export interface FinancialTotals {
  income: number;
  expense: number;
  incomeCount: number;
  expenseCount: number;
}

export interface FinancialFundTotals extends FinancialTotals {
  fundName: string;
}

export function calculateFinancialTotals(
  items: readonly FinancialLedgerItem[],
): FinancialTotals {
  return items.reduce<FinancialTotals>(
    (totals, item) => {
      if (item.type === "income") {
        totals.income += item.amount;
        totals.incomeCount += 1;
      } else {
        totals.expense += item.amount;
        totals.expenseCount += 1;
      }

      return totals;
    },
    { income: 0, expense: 0, incomeCount: 0, expenseCount: 0 },
  );
}

export function calculateFinancialTotalsByFund(
  items: readonly FinancialLedgerItem[],
): FinancialFundTotals[] {
  const totalsByFund = new Map<string, FinancialTotals>();

  for (const item of items) {
    const totals = totalsByFund.get(item.fundName) ?? {
      income: 0,
      expense: 0,
      incomeCount: 0,
      expenseCount: 0,
    };

    if (item.type === "income") {
      totals.income += item.amount;
      totals.incomeCount += 1;
    } else {
      totals.expense += item.amount;
      totals.expenseCount += 1;
    }

    totalsByFund.set(item.fundName, totals);
  }

  return Array.from(totalsByFund, ([fundName, totals]) => ({
    fundName,
    ...totals,
  }));
}
