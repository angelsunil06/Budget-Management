function Summary({ income, expense, balance }) {
  return (
    <section className="summary">
      <div className="card income-card">
        <div className="icon">💰</div>
        <h3>Total Income</h3>
        <h2>₹{income}</h2>
      </div>

      <div className="card expense-card">
        <div className="icon">💸</div>
        <h3>Total Expenses</h3>
        <h2>₹{expense}</h2>
      </div>

      <div className="card balance-card">
        <div className="icon">📊</div>
        <h3>Current Balance</h3>
        <h2>₹{balance}</h2>
      </div>
    </section>
  );
}

export default Summary;