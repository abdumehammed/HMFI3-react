import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function LoanCalculatorModal({ isOpen, onClose }) {
  const { t } = useLanguage();
  const [principal, setPrincipal] = useState('');
  const [interest, setInterest] = useState('');
  const [years, setYears] = useState('');
  const [results, setResults] = useState({
    monthly: '0.00',
    total: '0.00',
    totalInterest: '0.00',
  });

  if (!isOpen) return null;

  const handleCalculate = (e) => {
    e.preventDefault();
    const p = parseFloat(principal);
    const annual = parseFloat(interest);
    const y = parseInt(years, 10);
    if (!p || !y || isNaN(annual)) return;

    const monthlyRate = annual / 100 / 12;
    const count = y * 12;
    const monthlyPayment =
      monthlyRate === 0
        ? p / count
        : (p * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -count));
    const totalPayment = monthlyPayment * count;
    const totalInterest = totalPayment - p;

    setResults({
      monthly: monthlyPayment.toFixed(2),
      total: totalPayment.toFixed(2),
      totalInterest: totalInterest.toFixed(2),
    });
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-content">
        <span className="close" onClick={onClose}>
          &times;
        </span>
        <h2>{t.calculator.title}</h2>
        <form onSubmit={handleCalculate}>
          <label htmlFor="principal">{t.calculator.principal}</label>
          <input
            type="number"
            id="principal"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            required
          />

          <label htmlFor="interest">{t.calculator.interest}</label>
          <input
            type="number"
            id="interest"
            step="0.01"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            required
          />

          <label htmlFor="years">{t.calculator.years}</label>
          <input
            type="number"
            id="years"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            required
          />

          <button type="submit" className="mt-3">
            {t.calculator.calculate}
          </button>
        </form>
        <div id="results">
          <h3>{t.calculator.results}</h3>
          <p>
            {t.calculator.monthly}: Br. {results.monthly}
          </p>
          <p>
            {t.calculator.total}: Br. {results.total}
          </p>
          <p>
            {t.calculator.totalInterest}: Br. {results.totalInterest}
          </p>
        </div>
      </div>
    </div>
  );
}
