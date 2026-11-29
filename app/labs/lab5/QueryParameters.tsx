"use client";
import { useState } from "react";

export default function QueryParameters() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const [a, setA] = useState("34");
    const [b, setB] = useState("23");

    return (
        <div id="wd-query-parameters">
            <h4>Query Parameters</h4>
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
            <a id="wd-query-parameter-add" className="me-3 text-blue-700 underline" href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
                Add {a} + {b}
            </a>
            <a id="wd-query-parameter-subtract" className="me-3 text-blue-700 underline" href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}>
                Subtract {a} - {b}
            </a>
            <a id="wd-query-parameter-multiply" className="me-3 text-blue-700 underline" href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}>
                Multiply {a} × {b}
            </a>
            <a id="wd-query-parameter-divide" className="text-blue-700 underline" href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}>
                Divide {a} ÷ {b}
            </a>
            <hr />
        </div>
    );
}