const express = require("express");
const router = express.Router();
const { addExpense, getBalances, settleUp } =
  require("../controllers/expenseController");

router.post("/", addExpense);
router.get("/balances/:userId", getBalances);
router.post("/settle", settleUp);

module.exports = router;
