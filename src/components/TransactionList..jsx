import TransactionItem from "./TransactionItem";

function TransactionList({ transactions, deleteTransaction }) {
  return (
    <section className="transaction-list">
      <h2>Recent Transactions</h2>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <h3>📝 No Transactions Yet</h3>
          <p>Add your first income or expense to get started.</p>
        </div>
      ) : (
        transactions.map((transaction) => (
          <TransactionItem
            key={transaction.id}
            transaction={transaction}
            deleteTransaction={deleteTransaction}
          />
        ))
      )}
    </section>
  );
}

export default TransactionList;