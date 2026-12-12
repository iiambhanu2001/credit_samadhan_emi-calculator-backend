import { formatCurrency } from "../utils/formatCurrency";

function ResultCard({ result }) {
  if (!result) return null;

  return (
    <div className="result-card">
      <h2>Loan Summary</h2>

      <div className="summary-row">
        <span>Monthly EMI</span>
        <strong>{formatCurrency(result.emi)}</strong>
      </div>

      <div className="summary-row">
        <span>Total Interest</span>
        <strong>{formatCurrency(result.totalInterest)}</strong>
      </div>

      <div className="summary-row">
        <span>Total Payment</span>
        <strong>{formatCurrency(result.totalPayment)}</strong>
      </div>
    </div>
  );
}

export default ResultCard;