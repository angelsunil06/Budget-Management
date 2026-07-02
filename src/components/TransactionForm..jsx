import { useState } from "react";

function TransactionForm({ addTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (title.trim() === "" || amount === "" || type === "") {
      alert("Please fill in all fields.");
      return;
    }

    if (Number(amount) <= 0) {
      alert("Amount must be greater than 0.");
      return;
    }

    addTransaction({
      title,
      amount: Number(amount),
      type,
    });

    // Clear form
    setTitle("");
    setAmount("");
    setType("");
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <h2>📝 Add New Transaction</h2>

      <div className="form-group">
        <label>Transaction Name</label>
        <input
          type="text"
          placeholder="e.g. Salary, Grocery, Rent"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Amount (₹)</label>
        <input
          type="number"
          placeholder="Enter amount"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Transaction Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="" disabled>
            Select Transaction Type
          </option>
          <option value="Income">💰 Income</option>
          <option value="Expense">💸 Expense</option>
        </select>
      </div>

      <button type="submit" className="add-btn">
        ➕ Add Transaction
      </button>
    </form>
  );
}

export default TransactionForm;