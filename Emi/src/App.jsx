import React, { useState } from 'react'
import './App.css'
const App = () => {
  let [amount, setAmount] = useState('')
  let [interest, setInterest] = useState('')
  let [tenure, setTenure] = useState('')
  let [emi, setEmi] = useState('')
  let [totalInterest, setTotalInterest] = useState('')
  let [amountError, setAmountError] = useState('')
  let [interestError, setInterestError] = useState('')
  let [tenureError, setTenureError] = useState('')
  function handleSubmit(e) {
    e.preventDefault();

    setAmountError('');
    setInterestError('');
    setTenureError('');

    let isValid = true;

    if (!amount || Number(amount) <= 0) {
      setAmountError('Please enter a valid loan amount');
      isValid = false;
    }

    if (!interest || Number(interest) <= 0 || Number(interest) > 100) {
      setInterestError('Please enter a valid interest rate');
      isValid = false;
    }

    if (!tenure || Number(tenure) <= 0 || !Number.isInteger(Number(tenure))) {
      setTenureError('Please enter a valid tenure');
      isValid = false;
    }

    if (!isValid) return;

    let monthlyinterest = Number(interest) / (12 * 100);

    let emipermonth =
      (Number(amount) * monthlyinterest * (1 + monthlyinterest) ** Number(tenure)) /
      ((1 + monthlyinterest) ** Number(tenure) - 1);

    setEmi(emipermonth);

    let totalPayment = emipermonth * Number(tenure);

    setTotalInterest(totalPayment - Number(amount));
  }
  return (
    <div>
      <h2>Loan EMI Calculator</h2>

      <form onSubmit={handleSubmit}>
        <label> Amount:
          <input
            type="text"
            placeholder="Loan Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          {amountError && <p style={{color:'red'}}>{amountError}</p>}
        </label>
        <label> Interest Rate %:
          <input
            type="number"
            placeholder="Annual Interest Rate (%)"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
          />
          {interestError && <p style={{color:'red'}}>{interestError}</p>}
        </label>
        <label> Tenure:
          <input
            type="text"
            placeholder="Tenure (Months)"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
          />
           {tenureError && <p style={{color:'red'}}>{tenureError}</p>}
        </label>

        <h3>EMI:{Number(emi).toFixed(2)}</h3>
        <h3>Total Interest:{Number(totalInterest).toFixed(2)}</h3>

        <button type="submit">Calculate EMI</button>
      </form>
    </div>
  )
}

export default App