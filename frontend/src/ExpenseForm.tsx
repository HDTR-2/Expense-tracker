import {type SyntheticEvent, useState} from 'react'
import type {Category, Expense} from './types';
import {CategorySelect} from "./CategorySelect.tsx";


interface ExpenseFormProps {
    onAddExpense: (expense: Expense) => void;
}

export function ExpenseForm({onAddExpense}: ExpenseFormProps) {
    const [title, setTitle] = useState("")
    const [amount, setAmount] = useState("")
    const [category, setCategory] = useState('Еда');

    const handleSubmit = (e: SyntheticEvent) => {
        e.preventDefault();
        if (!title.trim() || !amount) return

        const newExpense: Expense = {
            id: Date.now(),
            title: title.trim(),
            amount: Number(amount),
            category,
        };

        onAddExpense(newExpense);
        setTitle("")
        setAmount("")
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="На что потратили?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <input
                type="number"
                placeholder="Сумма"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />
            <CategorySelect value={category} onChange={(val) => setCategory(val as Category)}/>

            <button type="submit">Добавить</button>


        </form>
    )
}