export const EXPENSE_CATEGORIES = [
  {
    value: 'Food',
    label: 'Food & Dining',
    shortLabel: 'Food',
    color: 'var(--chart-1)',
    hex: '#18181b',
  },
  {
    value: 'Rent',
    label: 'Rent & Utilities',
    shortLabel: 'Rent',
    color: 'var(--chart-2)',
    hex: '#52525b',
  },
  {
    value: 'Entertainment',
    label: 'Entertainment',
    shortLabel: 'Entertainment',
    color: 'var(--chart-3)',
    hex: '#71717a',
  },
  {
    value: 'Medicine',
    label: 'Medical & Health',
    shortLabel: 'Medicine',
    color: 'var(--chart-4)',
    hex: '#a1a1aa',
  },
  {
    value: 'Misc',
    label: 'Miscellaneous',
    shortLabel: 'Misc',
    color: 'var(--chart-5)',
    hex: '#d4d4d8',
  },
];

export const CATEGORY_LABEL_MAP = EXPENSE_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.value] = item.label;
    return acc;
  },
  { Salary: 'Income / Salary' }
);

export const CHART_CONFIG = EXPENSE_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.value] = {
      label: item.label,
      color: item.color,
    };
    return acc;
  },
  {
    value: {
      label: 'Amount (₹)',
    },
  }
);

export function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(value));
}
