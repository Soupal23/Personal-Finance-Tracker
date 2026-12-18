import { useId, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { EXPENSE_CATEGORIES, formatINR } from '@/constants/categories';

export function TransactionForm({ onAddTransaction }) {
  const headingId = useId();
  const textInputRef = useRef(null);
  const amountInputRef = useRef(null);

  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('Food');
  const [errors, setErrors] = useState({ text: '', amount: '' });

  const validateText = (val) => {
    if (!val.trim()) return 'Enter a short description for this record.';
    return '';
  };

  const validateAmount = (val) => {
    const parsed = parseFloat(val);
    if (!val.trim() || Number.isNaN(parsed) || parsed <= 0) {
      return 'Enter a valid amount greater than ₹0.';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const textError = validateText(text);
    const amountError = validateAmount(amount);

    if (textError || amountError) {
      setErrors({ text: textError, amount: amountError });
      toast.error(textError || amountError);
      if (textError) {
        textInputRef.current?.focus();
      } else {
        amountInputRef.current?.focus();
      }
      return;
    }

    const parsedAmount = parseFloat(amount);
    const record = {
      id: Date.now(),
      text: text.trim(),
      amount: parsedAmount,
      type,
      category: type === 'income' ? 'Salary' : category,
      createdAt: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    onAddTransaction(record);
    toast.success(
      `${type === 'income' ? 'Income' : 'Expense'} saved: ${record.text} (${
        type === 'income' ? '+' : '-'
      }₹${formatINR(parsedAmount)})`
    );

    setText('');
    setAmount('');
    setErrors({ text: '', amount: '' });
    textInputRef.current?.focus();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle id={headingId} className="text-base">
          Add New Record
        </CardTitle>
        <CardDescription>
          Log an income credit or categorized expense debit to your ledger.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={handleSubmit}
          aria-labelledby={headingId}
          noValidate
          className="space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="tx-description">
                Description <span aria-hidden="true" className="text-destructive">*</span>
              </Label>
              <Input
                ref={textInputRef}
                id="tx-description"
                name="description"
                type="text"
                placeholder="e.g. Groceries, Monthly Salary"
                value={text}
                enterKeyHint="next"
                required
                aria-invalid={Boolean(errors.text)}
                aria-describedby={errors.text ? 'tx-description-error' : undefined}
                onChange={(e) => {
                  const val = e.target.value;
                  setText(val);
                  if (errors.text && !validateText(val)) {
                    setErrors((prev) => ({ ...prev, text: '' }));
                  }
                }}
                onBlur={() => {
                  if (text.length > 0) {
                    setErrors((prev) => ({ ...prev, text: validateText(text) }));
                  }
                }}
              />
              {errors.text && (
                <p
                  id="tx-description-error"
                  role="alert"
                  className="text-xs text-destructive"
                >
                  {errors.text}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="tx-amount">
                Amount (₹) <span aria-hidden="true" className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-3 flex items-center font-mono text-sm text-muted-foreground"
                >
                  ₹
                </span>
                <Input
                  ref={amountInputRef}
                  id="tx-amount"
                  name="amount"
                  type="text"
                  inputMode="decimal"
                  placeholder="0.00"
                  value={amount}
                  enterKeyHint="done"
                  required
                  className="pl-7 font-mono tabular-nums"
                  aria-invalid={Boolean(errors.amount)}
                  aria-describedby={errors.amount ? 'tx-amount-error' : undefined}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val === '' || /^\d*\.?\d{0,2}$/.test(val)) {
                      setAmount(val);
                      if (errors.amount && !validateAmount(val)) {
                        setErrors((prev) => ({ ...prev, amount: '' }));
                      }
                    }
                  }}
                  onBlur={() => {
                    if (amount.length > 0) {
                      setErrors((prev) => ({
                        ...prev,
                        amount: validateAmount(amount),
                      }));
                    }
                  }}
                />
              </div>
              {errors.amount && (
                <p
                  id="tx-amount-error"
                  role="alert"
                  className="text-xs text-destructive"
                >
                  {errors.amount}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="tx-type">Record Type</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger id="tx-type" className="w-full">
                  <SelectValue placeholder="Select record type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="expense">Expense (Debit)</SelectItem>
                  <SelectItem value="income">Income (Credit)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {type === 'expense' ? (
              <div className="space-y-1.5">
                <Label htmlFor="tx-category">Category</Label>
                <Select value={category} onValueChange={setCategory}>
                  <SelectTrigger id="tx-category" className="w-full">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {EXPENSE_CATEGORIES.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ) : (
              <div className="space-y-1.5">
                <Label htmlFor="tx-income-category">Category</Label>
                <Input
                  id="tx-income-category"
                  value="Income / Salary"
                  disabled
                  readOnly
                  className="bg-muted/50 text-muted-foreground"
                />
              </div>
            )}
          </div>

          <Button type="submit" className="w-full sm:w-auto">
            <Plus className="size-4" aria-hidden="true" />
            Save Record
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
