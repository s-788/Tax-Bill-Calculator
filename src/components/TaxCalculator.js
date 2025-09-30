import React, { useState } from "react";

const gapStyle = { marginBottom: "20px" };

const TaxCalculator = () => {
  const [customerId, setCustomerId] = useState("");
  const [baseTariff, setBaseTariff] = useState(0);
  const [advanceAmount, setAdvanceAmount] = useState(0);
  const [lastDate, setLastDate] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  
  const [houseTax, setHouseTax] = useState(0);
  const [drainageTax, setDrainageTax] = useState(0);
  const [maintenanceTax, setMaintenanceTax] = useState(0);
  const [totalTax, setTotalTax] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [fine, setFine] = useState(0);
  const [finalBill, setFinalBill] = useState(0);

  // a) Calculate Total Tax
  const calculateTotalTax = () => {
    const house = baseTariff * 0.10; // 10% of base
    const drainage = (baseTariff + house) * 0.06; // 6% of (base + house)
    const maintenance = baseTariff * 0.05; // 5% of base
    const total = baseTariff + house + drainage + maintenance;

    setHouseTax(house);
    setDrainageTax(drainage);
    setMaintenanceTax(maintenance);
    setTotalTax(total);

    return total;
  };

  // b) Calculate Discount
  const calculateDiscount = () => {
    const tax = calculateTotalTax();
    let discountPercent = 0;

    if (tax >= 100 && tax <= 4000) discountPercent = 5;
    else if (tax >= 4001 && tax <= 5000) discountPercent = 10;
    else if (tax >= 5001 && tax <= 6000) discountPercent = 12;
    else if (tax >= 6001 && tax <= 7000) discountPercent = 14;

    const discountAmount = (tax * discountPercent) / 100;
    setDiscount(discountAmount);

    const totalBill = tax - discountAmount - advanceAmount;
    setFinalBill(totalBill >= 0 ? totalBill : 0);
  };

  // c) Calculate Fine / Check Payment
  const calculateFine = () => {
    const tax = calculateTotalTax();
    if (!paymentDate || !lastDate) return;

    const payment = new Date(paymentDate);
    const last = new Date(lastDate);

    if (payment <= last) {
      setFine(0);
      setFinalBill(tax - discount - advanceAmount);
      return;
    }

    const diffDays = (payment - last) / (1000 * 60 * 60 * 24);
    let finePercent = 0;

    if (diffDays <= 30) finePercent = 10;
    else if (diffDays <= 60) finePercent = 15;
    else finePercent = 25;

    const fineAmount = ((tax - discount) * finePercent) / 100;
    setFine(fineAmount);

    const totalBill = tax - discount + fineAmount - advanceAmount;
    setFinalBill(totalBill >= 0 ? totalBill : 0);
  };

  return (
    <div className="calculator-container" style={{ padding: "20px",  width: "400px" }}>
      

      {/* Input Fields */}
      <div style={gapStyle}>
        <label>Customer ID:</label>
        <input type="text" value={customerId} onChange={(e) => setCustomerId(e.target.value)} />
      </div>

      <div style={gapStyle}>
        <label>Base Tariff:</label>
        <input type="number" value={baseTariff} onChange={(e) => setBaseTariff(parseFloat(e.target.value) || 0)} />
      </div>

      <div style={gapStyle}>
        <label>Advance Amount:</label>
        <input type="number" value={advanceAmount} onChange={(e) => setAdvanceAmount(parseFloat(e.target.value) || 0)} />
      </div>

      <div style={gapStyle}>
        <label>Last Date of Payment:</label>
        <input type="date" value={lastDate} onChange={(e) => setLastDate(e.target.value)} />
      </div>

      <div style={gapStyle}>
        <label>Date of Payment:</label>
        <input type="date" value={paymentDate} onChange={(e) => setPaymentDate(e.target.value)} />
      </div>

      {/* Buttons */}
      <div style={gapStyle}>
        <button onClick={calculateDiscount}>Check Discount</button>
        <button onClick={calculateFine} style={{ marginLeft: "10px" }}>Check Payment</button>
      </div>

      {/* Results */}
      <div style={{ marginTop: "20px", borderTop: "1px solid #ccc", paddingTop: "10px" }}>
        <p><strong>House Tax:</strong> {houseTax.toFixed(2)}</p>
        <p><strong>Drainage Tax:</strong> {drainageTax.toFixed(2)}</p>
        <p><strong>Maintenance Tax:</strong> {maintenanceTax.toFixed(2)}</p>
        <p><strong>Total Tax:</strong> {totalTax.toFixed(2)}</p>
        <p><strong>Discount:</strong> {discount.toFixed(2)}</p>
        <p><strong>Fine:</strong> {fine.toFixed(2)}</p>
        <p><strong>Final Bill:</strong> {finalBill.toFixed(2)}</p>
      </div>
    </div>
  );
};

export default TaxCalculator;
