import { useState } from 'react';
import Topbar from './Topbar';
import Navbar from './Navbar';
import Footer from './Footer';
import LoanCalculatorModal from './LoanCalculatorModal';

export default function Layout({ children }) {
  const [calcOpen, setCalcOpen] = useState(false);

  return (
    <>
      <Topbar />
      <Navbar onOpenCalculator={() => setCalcOpen(true)} />
      {children}
      <Footer />
      <LoanCalculatorModal isOpen={calcOpen} onClose={() => setCalcOpen(false)} />
    </>
  );
}
