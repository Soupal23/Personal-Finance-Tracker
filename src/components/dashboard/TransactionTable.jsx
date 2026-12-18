import { useId, useState } from 'react';
import { ReceiptText, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CATEGORY_LABEL_MAP, formatINR } from '@/constants/categories';

export function TransactionTable({
  transactions,
  onDeleteTransaction,
  onClearAll,
}) {
  const headingId = useId();
  const [filter, setFilter] = useState('all');

  const filteredTransactions =
    filter === 'all'
      ? transactions
      : transactions.filter((t) => t.type === filter);

  const handleDelete = (item) => {
    onDeleteTransaction(item.id);
    toast.info(`Removed "${item.text}" from ledger.`);
  };

  const handleClearConfirm = () => {
    onClearAll();
    toast.info('All ledger records cleared.');
  };

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 space-y-0 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle id={headingId} className="text-base">
            Transaction Ledger
          </CardTitle>
          <CardDescription>
            Review, filter, and manage your recorded credits and debits.
          </CardDescription>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="income">Income</TabsTrigger>
              <TabsTrigger value="expense">Expenses</TabsTrigger>
            </TabsList>
          </Tabs>

          {transactions.length > 0 && (
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" variant="outline" size="sm" className="text-destructive hover:text-destructive">
                  <Trash2 className="size-3.5" aria-hidden="true" />
                  Clear All
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Clear all ledger records?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently remove all {transactions.length}{' '}
                    {transactions.length === 1 ? 'transaction' : 'transactions'}{' '}
                    from your current session. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleClearConfirm}
                    className="bg-destructive text-white hover:bg-destructive/90"
                  >
                    Clear Ledger
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          )}
        </div>
      </CardHeader>

      <CardContent>
        {filteredTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-12 text-center">
            <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ReceiptText className="size-5" aria-hidden="true" />
            </div>
            <p className="text-sm font-medium text-foreground">
              {transactions.length === 0
                ? 'Your ledger is empty'
                : `No ${filter} records yet`}
            </p>
            <p className="mt-1 max-w-xs text-xs text-muted-foreground">
              {transactions.length === 0
                ? 'Add your first income or expense record above to start tracking your balance.'
                : 'Switch tabs or add a new record to see entries here.'}
            </p>
          </div>
        ) : (
          <ScrollArea className="max-h-[420px] rounded-md border border-border">
            <div
              tabIndex={0}
              role="region"
              aria-labelledby={headingId}
              className="w-full overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Table>
                <TableCaption className="sr-only">
                  Recorded financial transactions
                </TableCaption>
                <TableHeader className="sticky top-0 z-10 bg-muted/80 backdrop-blur-xs">
                  <TableRow>
                    <TableHead scope="col">Details</TableHead>
                    <TableHead scope="col">Category</TableHead>
                    <TableHead scope="col" className="text-right">
                      Amount
                    </TableHead>
                    <TableHead scope="col" className="w-[52px] text-right">
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((t) => {
                    const isIncome = t.type === 'income';
                    return (
                      <TableRow key={t.id}>
                        <TableCell className="font-medium">
                          <div className="flex flex-col">
                            <span className="max-w-[200px] truncate text-foreground sm:max-w-[280px]">
                              {t.text}
                            </span>
                            {t.createdAt && (
                              <span className="font-mono text-[11px] text-muted-foreground">
                                {t.createdAt}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={isIncome ? 'secondary' : 'outline'}
                            className="font-normal"
                          >
                            {CATEGORY_LABEL_MAP[t.category] || t.category}
                          </Badge>
                        </TableCell>
                        <TableCell
                          className={`text-right font-mono font-semibold tabular-nums ${
                            isIncome
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {isIncome ? '+' : '-'}₹{formatINR(t.amount)}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            onClick={() => handleDelete(t)}
                            aria-label={`Delete transaction ${t.text}`}
                            className="text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="size-3.5" aria-hidden="true" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </ScrollArea>
        )}
      </CardContent>
    </Card>
  );
}
