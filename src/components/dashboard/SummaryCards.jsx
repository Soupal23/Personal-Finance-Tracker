import { TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { formatINR } from '@/constants/categories';

export function SummaryCards({
  balance,
  income,
  expenses,
  incomeCount,
  expenseCount,
}) {
  const isNegative = balance < 0;
  const savingsRate =
    income > 0 ? Math.round(((income - expenses) / income) * 100) : null;

  return (
    <section aria-label="Financial summary" className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <Card className="relative overflow-hidden border-zinc-300/80 dark:border-zinc-700/80">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardDescription className="text-xs font-medium uppercase tracking-wider">
            Net Balance
          </CardDescription>
          <div className="flex size-8 items-center justify-center rounded-md bg-secondary text-secondary-foreground">
            <Wallet className="size-4" aria-hidden="true" />
          </div>
        </CardHeader>
        <CardContent>
          <CardTitle
            className={`font-mono text-2xl font-bold tracking-tight tabular-nums sm:text-3xl ${
              isNegative ? 'text-rose-600 dark:text-rose-400' : 'text-foreground'
            }`}
          >
            {isNegative ? '-' : ''}₹{formatINR(balance)}
          </CardTitle>
          <div className="mt-2 flex items-center gap-2">
            <Badge variant="outline" className="font-mono text-[11px]">
              Bal. C/F
            </Badge>
            {savingsRate !== null && (
              <span className="text-xs text-muted-foreground tabular-nums">
                {savingsRate >= 0
                  ? `${savingsRate}% retained`
                  : `${Math.abs(savingsRate)}% deficit`}
              </span>
            )}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardDescription className="text-xs font-medium uppercase tracking-wider">
            Credits (Income)
          </CardDescription>
          <div className="flex size-8 items-center justify-center rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="size-4" aria-hidden="true" />
          </div>
        </CardHeader>
        <CardContent>
          <CardTitle className="font-mono text-2xl font-bold tracking-tight text-emerald-600 tabular-nums dark:text-emerald-400 sm:text-3xl">
            +₹{formatINR(income)}
          </CardTitle>
          <p className="mt-2 text-xs text-muted-foreground tabular-nums">
            {incomeCount} {incomeCount === 1 ? 'credit entry' : 'credit entries'} logged
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardDescription className="text-xs font-medium uppercase tracking-wider">
            Debits (Expenses)
          </CardDescription>
          <div className="flex size-8 items-center justify-center rounded-md bg-rose-500/10 text-rose-600 dark:text-rose-400">
            <TrendingDown className="size-4" aria-hidden="true" />
          </div>
        </CardHeader>
        <CardContent>
          <CardTitle className="font-mono text-2xl font-bold tracking-tight text-rose-600 tabular-nums dark:text-rose-400 sm:text-3xl">
            -₹{formatINR(expenses)}
          </CardTitle>
          <p className="mt-2 text-xs text-muted-foreground tabular-nums">
            {expenseCount} {expenseCount === 1 ? 'debit entry' : 'debit entries'} logged
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
