import { useState } from "react";

export default function AmountStepper(){
    const [amount, setAmount] = useState(10);
 return(
    <section className="amount-selector">

        <h2 className="config-prompt">Select an Amount</h2>
        <div className="amount-stepper">
            <button className="amount-btns amount-btn-minus" onClick={()=> setAmount( Math.max(1, Number(amount)-1))} disabled={amount<=1} >➖</button>
                <input type="number" min={1} max={50} value={amount} onChange={(e) => setAmount(e.target.value)} onBlur={() => setAmount(Math.min(50, Math.max(1, Number(amount) || 1)))} />
            <button className="amount-btns" onClick={() => setAmount( Math.min(Number(amount)+1, 50))} disabled={amount>=50}>➕</button>
        </div>
    </section>
 );
}