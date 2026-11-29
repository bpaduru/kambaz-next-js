"use client";
import { useState } from "react";

export default function PathParameters() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const [a, setA] = useState("34");
    const [b, setB] = useState("23");

    return (
        <div id="wd-path-parameters">
            <h4>Path Parameters</h4>
            <div className="mb-2 flex gap-2">
                <input
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={a}
                    onChange={(e) => setA(e.target.value)}
                />
                <input
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={b}
                    onChange={(e) => setB(e.target.value)}
                />
            </div>
            <a id="wd-path-parameter-add" className="me-3 text-blue-700 underline" href={`${HTTP_SERVER}/lab5/add/${a}/${b}`}>
                Add {a} + {b}
            </a>
            <a id="wd-path-parameter-subtract" className="me-3 text-blue-700 underline" href={`${HTTP_SERVER}/lab5/subtract/${a}/${b}`}>
                Subtract {a} - {b}
            </a>
            <a id="wd-path-parameter-multiply" className="me-3 text-blue-700 underline" href={`${HTTP_SERVER}/lab5/multiply/${a}/${b}`}>
                Multiply {a} × {b}
            </a>
            <a id="wd-path-parameter-divide" className="text-blue-700 underline" href={`${HTTP_SERVER}/lab5/divide/${a}/${b}`}>
                Divide {a} ÷ {b}
            </a>
            <hr />
        </div>
    );
}