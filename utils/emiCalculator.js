const calculateEMI = (
  principal,
  annualRate,
  months
) => {
  const monthlyRate =
    annualRate / 12 / 100;

  let emi;

  if (monthlyRate === 0) {
    emi = principal / months;
  } else {
    emi =
      (principal *
        monthlyRate *
        Math.pow(
          1 + monthlyRate,
          months
        )) /
      (Math.pow(
        1 + monthlyRate,
        months
      ) - 1);
  }

  const totalPayment =
    emi * months;

  const totalInterest =
    totalPayment - principal;

  return {
    emi: Number(emi.toFixed(2)),
    totalInterest: Number(
      totalInterest.toFixed(2)
    ),
    totalPayment: Number(
      totalPayment.toFixed(2)
    ),
  };
};

module.exports = calculateEMI;