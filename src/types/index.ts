export type Category = 'Food' | 'Travel' | 'Rent' | 'Utilities' | 'Shopping' | 'Entertainment' | 'Health' | 'Miscellaneous';

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  date: string;
  note?: string;
}

export interface Saving {
  id: string;
  amount: number;
  category: string; // Not restricted to enum for now (e.g., 'Emergency', 'Goal')
  date: string;
  note?: string;
}

export const CATEGORIES: Category[] = [
  'Food',
  'Travel',
  'Rent',
  'Utilities',
  'Shopping',
  'Entertainment',
  'Health',
  'Miscellaneous'
];
