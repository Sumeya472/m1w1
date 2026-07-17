const transactions = [
  { label: "salary", amount: 5000, type: "deposit" },
  { label: "rent", amount: -2000, type: "withdrawal" },
  { label: "groceries", amount: -750, type: "withdrawal" },
  { label: "freelance gig", amount: 1200, type: "deposit" },
  { label: "internet bill", amount: -450, type: "withdrawal" },
];

function direction(amount) {
  if (amount > 0) {
    return "IN";
  } else {
    return "OUT";
  }
}

const formatTx = ({ label, amount }) => {
  return `${label.toUpperCase()}: ${amount} birr (${direction(amount)})`;
};

const formattedTransactions = transactions.map(formatTx);

for (const transaction of formattedTransactions) {
  console.log(transaction);
}

const deposits = transactions.filter(
  (transaction) => transaction.type === "deposit",
);

console.log(`Deposits: ${deposits.length}`);

let balance = transactions.reduce((total, transaction) => {
  return total + transaction.amount;
}, 0);

console.log(`Final balance: ${balance} birr`);

if (balance > 0) {
  console.log("Account is healthy.");
} else {
  console.log("Warning: overdrawn!");
}

const fullStatement = [
  ...transactions,
  {
    label: "coffee",
    amount: -80,
    type: "withdrawal",
  },
];

console.log(`Transactions after adding coffee: ${fullStatement.length}`);
