// index.js
const express = require('express');
const { users, balances } = require('./store');
const { addExpense } = require('./logic');

const app = express();
app.use(express.json());

// 1. Create User
app.post('/users', (req, res) => {
    const { id, name } = req.body;
    users[id] = { name };
    res.status(201).send(`User ${name} created.`);
});

// 2. Add Expense
app.post('/expenses', (req, res) => {
    const { payerId, amount, participants, splitType, splitData } = req.body;
    addExpense(payerId, amount, participants, splitType, splitData);
    res.send("Expense added successfully.");
});

// 3. Get Individual Balance
app.get('/balances/:userId', (req, res) => {
    const userId = req.params.userId;
    const userBalance = balances[userId] || {};
    
    let summary = { oweMe: {}, iOwe: {} };
    
    for (let otherId in userBalance) {
        const bal = userBalance[otherId];
        if (bal > 0) summary.oweMe[otherId] = bal;
        else if (bal < 0) summary.iOwe[otherId] = Math.abs(bal);
    }
    
    res.json(summary);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));