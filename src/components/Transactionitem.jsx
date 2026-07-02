function TransactionItem({ transaction, deleteTransaction }) {
  return (
    <div className={`transaction-item ${transaction.type.toLowerCase()}`}>
      <div className="transaction-info">
        <h3>{transaction.title}</h3>
        <p>{transaction.type}</p>
      </div>

      <div className="transaction-actions">
        <span className="amount">₹{transaction.amount}</span>

        <button
          className="delete-btn"
          onClick={() => deleteTransaction(transaction.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TransactionItem;