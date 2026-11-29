"use client";
import { useState } from "react";

export default function Calculator() {
    const [a, setA] = useState("5");
    const [b, setB] = useState("3");
    const [operation, setOperation] = useState("add");
    const [result, setResult] = useState("");

    const calculate = async () => {
        const response = await fetch(`/api/lab5/calculator?a=${a}&b=${b}&operation=${operation}`);
        const data = await response.json();
        if (data.error) {
            setResult(data.error);
        } else {
            const symbol = { add: "+", subtract: "-", multiply: "×", divide: "÷" }[operation];
            setResult(`${data.a} ${symbol} ${data.b} = ${data.result}`);
        }
    };

    return (
        <div id="wd-calculator">
            <h4>Calculator (Next.js Web API)</h4>
            <div className="mb-2 flex gap-2">
                <input id="wd-calc-a" className="rounded border border-neutral-300 px-2 py-1" value={a} onChange={(e) => setA(e.target.value)} />
                <input id="wd-calc-b" className="rounded border border-neutral-300 px-2 py-1" value={b} onChange={(e) => setB(e.target.value)} />
                <select id="wd-calc-operation" className="rounded border border-neutral-300 px-2 py-1" value={operation} onChange={(e) => setOperation(e.target.value)}>
                    <option value="add">+</option>
                    <option value="subtract">-</option>
                    <option value="multiply">×</option>
                    <option value="divide">÷</option>
                </select>
                <button type="button" onClick={calculate} className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white">
                    Calculate
                </button>
            </div>
            <input readOnly className="w-full rounded border border-neutral-300 bg-neutral-100 px-2 py-1" value={result} />
            <hr />
        </div>
    );
}