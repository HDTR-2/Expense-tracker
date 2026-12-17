import {useEffect, useState} from 'react'
import './App.css'
import type {Expense} from './types';

import {ExpenseForm} from "./ExpenseForm.tsx";
import {ExpenseList} from "./ExpenseList.tsx";
import {CategorySelect} from "./CategorySelect.tsx";


function App() {
    const [expenses, setExpenses] = useState<Expense[]>(() => {
        const saved = localStorage.getItem("expenses");
        return saved ? JSON.parse(saved) : []
    });

    const [selectedCategory, setSelectedCategory] = useState('Все');

    const filterExpenses = selectedCategory === "Все" ? expenses : expenses.filter((item) => item.category === selectedCategory)

    useEffect(() => {
        localStorage.setItem('expenses', JSON.stringify(expenses))
    }, [expenses]);

    const handleDelete = (id: number) => {
        setExpenses(expenses.filter((item) => item.id !== id))
    }
    const totalAmount = filterExpenses.reduce((sum, item) => sum + item.amount, 0)
    const handleAddExpense = (newExpense: Expense) => {

        setExpenses([...expenses, newExpense])
    }
    return (
        <div>
            <h1>Трекер расходов</h1>
            <ExpenseForm onAddExpense={handleAddExpense}/>

            <CategorySelect value={selectedCategory} onChange={setSelectedCategory} showAll={true}/>

            <ExpenseList expenses={filterExpenses} onDelete={handleDelete}/>
            <span>{totalAmount} ₽ </span>

        </div>
    );
}


export default App
