import { useState } from 'react';
import './index.css';

function App() {
  const [transactions, setTransactions] = useState([
    { id: 1, name: 'Aisha', amount: 1200, status: 'Success' },
    { id: 2, name: 'Rahul', amount: 500, status: 'Pending' },
    { id: 3, name: 'Leena', amount: 750, status: 'Failed' },
  ]);

  const total = transactions
    .filter(t => t.status === 'Success')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="dashboard">
      <header>
        <h1>SmartPay Dashboard</h1>
      </header>

      <section className="summary">
        <h2>Total Successful: ₹{total}</h2>
      </section>

      <section className="transactions">
        <h2>Recent Transactions</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.name}</td>
                <td>₹{t.amount}</td>
                <td className={t.status.toLowerCase()}>{t.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;
