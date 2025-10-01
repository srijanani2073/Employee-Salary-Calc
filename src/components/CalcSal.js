import React, { useState } from "react";
import "../App.css";

function CalcSal() {
  const [basicPay, setBasicPay] = useState("");
  const [da, setDa] = useState(0);
  const [hra, setHra] = useState(0);
  const [specialAllowance, setSpecialAllowance] = useState(0);
  const [totalSalary, setTotalSalary] = useState(0);
  const [grade, setGrade] = useState("");
  const [bonus, setBonus] = useState(0);

  const calculateSalary = () => {
    const bp = parseFloat(basicPay);

    if (isNaN(bp) || bp <= 0) {
      alert("Enter salary other than 0!!");
      return;
    }

    const daVal = 0.3 * bp;
    const hraVal = 0.1 * bp;
    const saVal = 0.05 * bp;
    const total = bp + daVal + hraVal + saVal;

    setDa(daVal);
    setHra(hraVal);
    setSpecialAllowance(saVal);
    setTotalSalary(total);
  };

  const checkGrade = () => {
    let g = "";
    if (totalSalary >= 10000 && totalSalary <= 20000) g = "A";
    else if (totalSalary >= 20001 && totalSalary <= 30000) g = "B";
    else if (totalSalary >= 30001 && totalSalary <= 40000) g = "C";
    else if (totalSalary > 40000) g = "EXC";
    else g = "Not eligible";

    setGrade(g);
  };

  const checkBonus = () => {
    const bp = parseFloat(basicPay);
    let b = 0;
    if (grade === "A") b = 0.15 * bp;
    else if (grade === "B") b = 0.12 * bp;
    else if (grade === "C") b = 0.06 * bp;
    else if (grade === "EXC") b = 0.05 * bp;

    setBonus(b);
  };

  return (
    <div className="container">
      <h1>Employee Tax Calculator</h1>

      <div className="input-section">
        <label>Enter Basic Pay: </label>
        <input
          type="number"
          value={basicPay}
          onChange={(e) => setBasicPay(e.target.value)}
        />
        <button onClick={calculateSalary}>Calculate Salary</button>
      </div>

      <div className="output-section">
        <h2>Salary Details</h2>
        <p>Basic Pay: {basicPay}</p>
        <p>DA (30%): {da}</p>
        <p>HRA (10%): {hra}</p>
        <p>Special Allowance (5%): {specialAllowance}</p>
        <p><strong>Total Salary: {totalSalary}</strong></p>
      </div>

      <div className="grade-section">
        <button onClick={checkGrade}>Check Grade</button>
        <p>Employee Grade: <strong>{grade}</strong></p>
      </div>

      <div className="bonus-section">
        <button onClick={checkBonus}>Check Bonus</button>
        <p>Bonus: <strong>{bonus}</strong></p>
      </div>
    </div>
  );
}

export default CalcSal;
