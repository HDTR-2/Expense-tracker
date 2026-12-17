export interface Expense {
    id: number;
    title: string;
    amount: number;
    category: string;
}

export type Category = 'Еда' | 'Транспорт' | 'Развлечения';

export const CATEGORIES: Category[] = ["Еда", "Транспорт", "Развлечения"]