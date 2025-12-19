const store = require("../data/store");

exports.createGroup = (req, res) => {
  const { id, name, members } = req.body;
  store.groups.push({ id, name, members });
  res.json({ message: "Group created" });
};
