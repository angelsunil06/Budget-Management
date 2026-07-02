function Header() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <header className="header">
      <h1>💰 Smart Budget Tracker</h1>
      <p>Track your income, expenses, and savings with ease.</p>
      <span className="date">{today}</span>
    </header>
  );
}

export default Header;