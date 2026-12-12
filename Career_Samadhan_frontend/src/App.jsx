import { useState } from "react";
import EMIForm from "./components/EMIForm";
import ResultCard from "./components/ResultCard";
import ScheduleTable from "./components/ScheduleTable";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="container">
      <h1>Loan EMI Calculator</h1>
      <p className="subtitle">
        Calculate monthly EMI, total interest, and repayment amount instantly.
      </p>

      <EMIForm setResult={setResult} />

      <ResultCard result={result} />

      {result && (
        <ScheduleTable
          schedule={result.schedule}
        />
      )}
    </div>
  );
}

export default App;