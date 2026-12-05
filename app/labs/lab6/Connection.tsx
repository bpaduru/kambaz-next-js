"use client";
import { useState } from "react";

export default function Connection() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const [status, setStatus] = useState("Click to read the connection status.");

    const checkConnection = async () => {
        const response = await fetch(`${HTTP_SERVER}/lab6/connection`);
        const data = await response.json();
        setStatus(data.message);
    };

    return (
        <div id="wd-lab6-connection">
            <h3>MongoDB connection</h3>
            <p>Students set DATABASE_CONNECTION_STRING on Express. This demo checks the server&apos;s database connection status.</p>
            <button
                type="button"
                onClick={checkConnection}
                id="wd-read-connection-status"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            >
                Read connection status
            </button>
            <p>{status}</p>
            <hr />
        </div>
    );
}