const store = require("../data/store");

exports.createUser = (req, res) => {
  const { id, name } = req.body;
  store.users.push({ id, name });
  store.balances[id] = {};
  res.json({ message: "User created" });
};

exports.getUsers = (req, res) => {
  res.json(store.users);
};
