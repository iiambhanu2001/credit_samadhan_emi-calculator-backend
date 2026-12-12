export const calculateEMI = (
  principal,
  annualRate,
  months
) => {
  const monthlyRate = annualRate / 12 / 100;

  let emi;

  if (monthlyRate === 0) {
    emi = principal / months;
  } else {
    emi =
      (principal *
        monthlyRate *
        Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
  }

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  let balance = principal;

  const schedule = [];

  for (let i = 1; i <= months; i++) {
    const interest = balance * monthlyRate;
    const principalPaid = emi - interest;

    balance -= principalPaid;

    schedule.push({
      month: i,
      emi,
      principalPaid,
      interest,
      balance: Math.max(balance, 0),
    });
  }

  return {
    emi,
    totalPayment,
    totalInterest,
    schedule,
  };
};