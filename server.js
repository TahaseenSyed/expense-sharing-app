const express = require("express");
const app = express();

app.use(express.json());

app.use("/users", require("./routes/userRoutes"));
app.use("/groups", require("./routes/groupRoutes"));
app.use("/expenses", require("./routes/expenseRoutes"));

app.get("/", (req, res) => {
  res.send("Expense Sharing App Backend Running");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
