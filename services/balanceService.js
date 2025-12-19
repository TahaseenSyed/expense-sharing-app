exports.updateBalance = (balances, payer, participant, amount) => {
  if (!balances[participant][payer]) balances[participant][payer] = 0;
  if (!balances[payer][participant]) balances[payer][participant] = 0;

  balances[participant][payer] += amount;
  balances[payer][participant] -= amount;
};
