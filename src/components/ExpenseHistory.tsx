// import React from 'react'

import { useAppSelector } from "../hooks/hooks";

function ExpenseHistory() {
    const expenseHistory = useAppSelector(
        (state) => state.expenseKey.expenseHistory
    );
    console.log("expenseHistory ", expenseHistory);

    return (
        <div className="w-100">
            {expenseHistory.map((ex, i) => (
                <div
                    key={i}
                    className={
                        ex.amount < 0
                            ? "shadow-sm p-1 my-2 d-flex bg-danger rounded text-white"
                            : "shadow-sm p-1 my-2 d-flex bg-success rounded text-white"
                    }
                >
                    <div>{ex.expenseName}</div>
                    <div>{ex.amount}</div>
                </div>
            ))}
        </div>
    );
}

export default ExpenseHistory;
