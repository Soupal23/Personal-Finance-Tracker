import { useEffect, useMemo, useState } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { ExpenseChart } from '@/components/dashboard/ExpenseChart';
import { Header } from '@/components/dashboard/Header';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { TransactionForm } from '@/components/dashboard/TransactionForm';
import { TransactionTable } from '@/components/dashboard/TransactionTable';
import { CATEGORY_LABEL_MAP } from '@/constants/categories';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const { income, expenses, balance, incomeCount, expenseCount, chartData } =
    useMemo(() => {
      let inc = 0;
      let exp = 0;
      let incCount = 0;
      let expCount = 0;
      const categoryTotals = {};

      for (const t of transactions) {
        if (t.type === 'income') {
          inc += t.amount;
          incCount += 1;
        } else {
          exp += t.amount;
          expCount += 1;
          categoryTotals[t.category] =
            (categoryTotals[t.category] || 0) + t.amount;
        }
      }

      const data = Object.entries(categoryTotals)
        .map(([category, value]) => ({
          category,
          name: CATEGORY_LABEL_MAP[category] || 'Miscellaneous',
          value,
        }))
        .sort((a, b) => b.value - a.value);

      return {
        income: inc,
        expenses: exp,
        balance: inc - exp,
        incomeCount: incCount,
        expenseCount: expCount,
        chartData: data,
      };
    }, [transactions]);

  const handleAddTransaction = (record) => {
    setTransactions((prev) => [record, ...prev]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const handleClearAll = () => {
    setTransactions([]);
  };

  const today = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <Header
          dateLabel={today}
          transactionCount={transactions.length}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
        />

        <main className="space-y-6">
          <SummaryCards
            balance={balance}
            income={income}
            expenses={expenses}
            incomeCount={incomeCount}
            expenseCount={expenseCount}
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7 xl:col-span-8">
              <TransactionForm onAddTransaction={handleAddTransaction} />
              <TransactionTable
                transactions={transactions}
                onDeleteTransaction={handleDeleteTransaction}
                onClearAll={handleClearAll}
              />
            </div>

            <div className="lg:col-span-5 xl:col-span-4">
              <div className="lg:sticky lg:top-6">
                <ExpenseChart chartData={chartData} totalExpenses={expenses} />
              </div>
            </div>
          </div>
        </main>
      </div>

      <Toaster theme={isDark ? 'dark' : 'light'} richColors position="bottom-right" />
    </div>
  );
}

export default App;
