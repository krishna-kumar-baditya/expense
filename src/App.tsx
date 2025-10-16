import { Container } from "react-bootstrap";
import "./App.css";
import Balance from "./components/Balance";
import IncomeAndExpense from "./components/IncomeAndExpense";
import ExpenseHistory from "./components/ExpenseHistory";
import TransactionForm from "./components/TransactionForm";

function App() {
    return (
        <>
            <div className="">
                <Container
                    className="d-flex flex-column align-items-center mt-5 card shadow p-3"
                    style={{ maxWidth: "500px" }}
                >
                    <Balance />
                    <IncomeAndExpense />
                    <ExpenseHistory />
                    <TransactionForm />
                </Container>
            </div>
        </>
    );
}

export default App;
