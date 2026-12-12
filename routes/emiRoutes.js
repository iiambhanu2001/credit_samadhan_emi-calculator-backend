const express =
  require("express");

const {getEMI,} = require(
  "../controllers/emiController"
);

const router =
  express.Router();

router.post("/calculate",getEMI);

module.exports = router;