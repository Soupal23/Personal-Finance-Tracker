import { Moon, Sun, WalletCards } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export function Header({ dateLabel, transactionCount, isDark, onToggleTheme }) {
  return (
    <header className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-xs">
          <WalletCards className="size-5" aria-hidden="true" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              FinTrack
            </h1>
            <Badge variant="secondary" className="font-mono text-[11px] font-medium">
              Personal Ledger
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Real-time in-memory expense &amp; cashflow tracker
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 sm:justify-end">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-mono">{dateLabel}</span>
          <span aria-hidden="true" className="text-border">•</span>
          <span className="font-medium text-foreground tabular-nums">
            {transactionCount} {transactionCount === 1 ? 'record' : 'records'}
          </span>
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          aria-pressed={isDark}
        >
          {isDark ? (
            <Sun className="size-4" aria-hidden="true" />
          ) : (
            <Moon className="size-4" aria-hidden="true" />
          )}
        </Button>
      </div>
    </header>
  );
}
