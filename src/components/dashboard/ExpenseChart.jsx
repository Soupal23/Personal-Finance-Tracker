import { PieChart as PieChartIcon } from 'lucide-react';
import { Cell, Label as RechartsLabel, Pie, PieChart } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Separator } from '@/components/ui/separator';
import {
  CHART_CONFIG,
  EXPENSE_CATEGORIES,
  formatINR,
} from '@/constants/categories';

export function ExpenseChart({ chartData, totalExpenses }) {
  const colorByCategory = EXPENSE_CATEGORIES.reduce((acc, item) => {
    acc[item.value] = item.color;
    return acc;
  }, {});

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="text-base">Expense Breakdown</CardTitle>
        <CardDescription>
          Distribution of debits across spending categories
        </CardDescription>
      </CardHeader>

      <CardContent className="flex-1">
        {chartData.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16 text-center">
            <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <PieChartIcon className="size-5" aria-hidden="true" />
            </div>
            <p className="text-sm font-medium text-foreground">
              No expense data yet
            </p>
            <p className="mt-1 max-w-[220px] text-xs text-muted-foreground">
              Add an expense record to visualize your category ratios here.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <ChartContainer
              config={CHART_CONFIG}
              className="mx-auto aspect-square max-h-[240px]"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      hideLabel
                      formatter={(value, name) => (
                        <div className="flex w-full items-center justify-between gap-4">
                          <span className="text-muted-foreground">
                            {CHART_CONFIG[name]?.label || name}
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-foreground">
                            ₹{formatINR(Number(value))}
                          </span>
                        </div>
                      )}
                    />
                  }
                />
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="category"
                  innerRadius={62}
                  outerRadius={92}
                  strokeWidth={2}
                  stroke="var(--card)"
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.category}
                      fill={colorByCategory[entry.category] || 'var(--chart-5)'}
                    />
                  ))}
                  <RechartsLabel
                    content={({ viewBox }) => {
                      if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                        return (
                          <text
                            x={viewBox.cx}
                            y={viewBox.cy}
                            textAnchor="middle"
                            dominantBaseline="middle"
                          >
                            <tspan
                              x={viewBox.cx}
                              y={viewBox.cy - 4}
                              className="fill-foreground font-mono text-lg font-bold"
                            >
                              ₹{formatINR(totalExpenses)}
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={viewBox.cy + 16}
                              className="fill-muted-foreground text-[11px]"
                            >
                              Total Spent
                            </tspan>
                          </text>
                        );
                      }
                      return null;
                    }}
                  />
                </Pie>
              </PieChart>
            </ChartContainer>

            <Separator />

            <ul className="space-y-2.5" aria-label="Category totals">
              {chartData.map((entry) => {
                const pct =
                  totalExpenses > 0
                    ? Math.round((entry.value / totalExpenses) * 100)
                    : 0;
                return (
                  <li
                    key={entry.category}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="size-2.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor:
                            colorByCategory[entry.category] || 'var(--chart-5)',
                        }}
                        aria-hidden="true"
                      />
                      <span className="text-muted-foreground">{entry.name}</span>
                    </div>
                    <div className="flex items-center gap-3 font-mono tabular-nums">
                      <span className="text-xs text-muted-foreground">
                        {pct}%
                      </span>
                      <span className="font-medium text-foreground">
                        ₹{formatINR(entry.value)}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
