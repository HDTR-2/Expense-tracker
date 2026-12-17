import {CATEGORIES} from "./types.ts";

interface CategorySelectProps {
    value: string;
    onChange: (e: string) => void;
    showAll?: boolean;
}


export function CategorySelect({value, onChange, showAll}: CategorySelectProps) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
        >
            {showAll ? <option value="Все">Все категории</option> : ""}
            {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
            ))}
        </select>
    );
}

