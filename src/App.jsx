import { useState } from "react";
import { useEffect } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [amount, setAmount] = useState("");
  const [code, setCode] = useState("");
  const [transactions, setTransactions] = useState([]);
  const [message, setMessage] = useState("");
  useEffect(() => {
  fetch("http://localhost:5000/transactions")
    .then(res => res.json())
    .then(data => setTransactions(data));
}, []);

  /*const handlePayment = () => {
    if (!username || !amount || !code) {
      setMessage("Please fill all fields!");
      return;
    }
    if (code.length !== 4 || isNaN(code)) {
      setMessage("Enter a valid 4-digit confirmation code!");
      return;
    }

    const newTransaction = {
      id: Date.now(),
      username,
      amount,
      date: new Date().toLocaleString(),
    };

    setTransactions([newTransaction, ...transactions]);
    setUsername("");
    setAmount("");
    setCode("");
    setMessage("Payment successful!");
  };*/
  const handlePayment = async () => {
  if (!username || !amount || !code) {
    setMessage("Please fill all fields!");
    return;
  }

  if (!/^\d{4}$/.test(code)) {
    setMessage("Invalid code!");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/transactions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, amount }),
    });

    const data = await res.json();

    setTransactions([data, ...transactions]);
    setMessage("Payment successful!");

    setUsername("");
    setAmount("");
    setCode("");
  } catch {
    setMessage("Server error!");
  }
};

  return (
    <div className="app-container">
      <h1>SmartPay Dashboard</h1>
      <div className="payment-box">
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter 4-digit code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          maxLength={4}
        />
        <button onClick={handlePayment}>Confirm Payment</button>
        {message && <p className="message">{message}</p>}
      </div>

      <h2>Transaction History</h2>
      {transactions.length === 0 ? (
        <p>No transactions yet.</p>
      ) : (
        <ul className="transaction-list">
          {transactions.map((t) => (
            <li key={t.id}>
              <strong>{t.username}</strong> paid ₹{t.amount} on {t.date}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
