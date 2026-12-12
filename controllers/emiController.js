const calculateEMI =
  require("../utils/emiCalculator");

const getEMI = (req, res) => {
  const {
    amount,
    rate,
    tenure,
  } = req.body;

  if (
    !amount ||
    amount <= 0
  ) {
    return res.status(400).json({
      message:
        "Loan amount must be greater than 0",
    });
  }

  if (
    rate < 0
  ) {
    return res.status(400).json({
      message:
        "Interest rate cannot be negative",
    });
  }

  if (
    !tenure ||
    tenure <= 0
  ) {
    return res.status(400).json({
      message:
        "Tenure must be greater than 0",
    });
  }

  const result =
    calculateEMI(
      amount,
      rate,
      tenure
    );

  res.json(result);
};

module.exports = {
  getEMI,
};