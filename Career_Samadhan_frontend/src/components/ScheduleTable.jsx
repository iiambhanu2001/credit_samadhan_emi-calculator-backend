import { formatCurrency } from "../utils/formatCurrency";

function ScheduleTable({ schedule }) {
  if (!schedule?.length) return null;

  return (
    <div className="table-wrapper">
      <h2>EMI Breakdown</h2>

      <table>
        <thead>
          <tr>
            <th>Month</th>
            <th>EMI</th>
            <th>Principal</th>
            <th>Interest</th>
          </tr>
        </thead>

        <tbody>
          {schedule.slice(0, 12).map((item) => (
            <tr key={item.month}>
              <td>{item.month}</td>
              <td>{formatCurrency(item.emi)}</td>
              <td>{formatCurrency(item.principalPaid)}</td>
              <td>{formatCurrency(item.interest)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p className="note">
        Showing first 12 months only.
      </p>
    </div>
  );
}

export default ScheduleTable;