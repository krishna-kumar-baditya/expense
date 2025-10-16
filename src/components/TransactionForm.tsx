// import React from 'react'

import { useState } from "react";
import { useAppDispatch } from "../hooks/hooks";
import {
    addExpenseToHistory,
    type IExpense,
} from "../redux/features/expenseSlice";
import { Button, Form } from "react-bootstrap";

function TransactionForm() {
    const dispatch = useAppDispatch();
    const [expense, setExpense] = useState<IExpense>({
        expenseName: "",
        amount: "",
    });
    const onChange = <K extends keyof IExpense>(key: K, value: IExpense[K]) => {
        setExpense({ ...expense, [key]: value });
    };
    return (
        <>
            <Form className="mt-5">
                <h3 className="border-bottom border-2">Add New Transaction</h3>
                <Form.Group
                    className="mb-3"
                    controlId="exampleForm.ControlInput1"
                >
                    <Form.Label>Text</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Enter Text"
                        name="expenseName"
                        onChange={(e) =>
                            onChange(
                                e.target.name as keyof IExpense,
                                e.target.value
                            )
                        }
                    />
                </Form.Group>
                <Form.Group
                    className="mb-3"
                    controlId="exampleForm.ControlInput2"
                >
                    <Form.Label>Amount</Form.Label>
                    <Form.Control
                        type="number"
                        placeholder="Enter Amount"
                        name="amount"
                        onChange={(e) =>
                            onChange(
                                e.target.name as keyof IExpense,
                                e.target.value
                            )
                        }
                    />
                </Form.Group>
                <Button
                    onClick={() => {
                        if (
                            typeof expense.amount === "string" &&
                            !isNaN(parseFloat(expense.amount))
                        ) {
                            dispatch(addExpenseToHistory(expense));
                        }
                    }}
                >
                    Add Transaction
                </Button>
            </Form>
        </>
    );
}

export default TransactionForm;
