const store = require("../data/store");
const { updateBalance } = require("../services/balanceService");

exports.addExpense = (req, res) => {
  const { groupId, payer, amount, splitType, splits } = req.body;

  splits.forEach(split => {
    let share = 0;

    if (splitType === "EQUAL") {
      share = amount / splits.length;
    } 
    else if (splitType === "EXACT") {
      share = split.amount;
    } 
    else if (splitType === "PERCENT") {
      share = (amount * split.percent) / 100;
    }

    if (split.userId !== payer) {
      updateBalance(store.balances, payer, split.userId, share);
    }
  });

  res.json({ message: "Expense added successfully" });
};

exports.getBalances = (req, res) => {
  const userId = req.params.userId;
  res.json(store.balances[userId]);
};

exports.settleUp = (req, res) => {
  const { from, to } = req.body;
  store.balances[from][to] = 0;
  store.balances[to][from] = 0;
  res.json({ message: "Settlement completed" });
};
