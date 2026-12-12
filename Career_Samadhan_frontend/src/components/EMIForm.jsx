import { useState } from "react";
import axios from "axios";

function EMIForm({ setResult }) {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const loanAmount = Number(amount);
    const annualRate = Number(rate);
    const months = Number(tenure);

    // Validation
    if (loanAmount <= 0) {
      setError("Loan amount must be greater than zero.");
      return;
    }

    if (annualRate < 0) {
      setError("Interest rate cannot be negative.");
      return;
    }

    if (months <= 0) {
      setError("Tenure must be greater than zero.");
      return;
    }

    setError("");

    try {
      const response = await axios.post(
        "https://career-samadhan-emi-calculator-backend-1.onrender.com/api/emi/calculate",
        {
          amount: loanAmount,
          rate: annualRate,
          tenure: months,
        }
      );

      setResult(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Something went wrong while calculating EMI."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group">
        <label>Loan Amount (₹)</label>

        <input
          type="number"
          placeholder="Loan Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />
      </div>

      <div className="input-group">
        <label>Interest Rate (%)</label>

        <input
          type="number"
          placeholder="Interest Rate (%)"
          value={rate}
          onChange={(e) =>
            setRate(e.target.value)
          }
        />
      </div>

      <div className="input-group">
        <label>Tenure (Months)</label>

        <input
          type="number"
          placeholder="Tenure (Months)"
          value={tenure}
          onChange={(e) =>
            setTenure(e.target.value)
          }
        />
      </div>

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="calculate-btn"
      >
        Calculate EMI
      </button>
    </form>
  );
}

export default EMIForm;