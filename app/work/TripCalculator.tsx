"use client";

import { useState } from "react";

const initial = {
  "Freight charge": "48000",
  Fuel: "21500",
  Tolls: "4200",
  "Driver costs": "6300",
};
const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function TripCalculator() {
  const [amounts, setAmounts] = useState(initial);
  const valid = Object.values(amounts).every(
    (v) => /^\d{1,8}(\.\d{1,2})?$/.test(v),
  );
  const remaining = Number(amounts["Freight charge"]) - Number(amounts.Fuel)
    - Number(amounts.Tolls) - Number(amounts["Driver costs"]);

  return (
    <fieldset className="trip-ledger">
      <legend>Sample trip · INR</legend>
      {Object.entries(amounts).map(([label, value]) => (
        <label key={label}>
          {label}
          <input
            type="text"
            inputMode="decimal"
            maxLength={11}
            value={value}
            onChange={(event) => setAmounts({ ...amounts, [label]: event.target.value })}
          />
        </label>
      ))}
      <div>
        After listed costs
        <output aria-live="polite">
          {valid ? currency.format(Math.round(remaining * 100) / 100) : "Check amounts"}
        </output>
      </div>
      {!valid && <p>Enter a positive amount or zero, with up to eight digits and two decimal places.</p>}
      <button type="button" onClick={() => setAmounts(initial)}>Reset example</button>
    </fieldset>
  );
}
