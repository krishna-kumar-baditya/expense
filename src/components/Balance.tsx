// import React from 'react'
import { useAppSelector } from "../hooks/hooks";

function Balance() {
    const balance = useAppSelector((state) => state.expenseKey.balance);

    return (
        <>
            <div>
                <p className="fw-bold">
                    Your Balance :
                    <span className="text-muted">${balance}</span>
                </p>
            </div>
        </>
    );
}

export default Balance;
