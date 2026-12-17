import type {Expense} from "./types.ts";


interface ExpenseListProps {
    expenses: Expense[];
    onDelete: (id: number) => void
}

export function ExpenseList({expenses, onDelete}: ExpenseListProps) {
    return (
        <ul>
            {expenses.map((item) => (
                <li key={item.id}>
                    {item.title} — {item.amount} ₽ ({item.category})
                    <button onClick={() => onDelete(item.id)}>Удалить</button>
                </li>
            ))}
        </ul>
    );
}

