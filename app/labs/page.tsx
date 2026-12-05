import Link from "next/link";

export default function Labs() {
    return (
        <div id="wd-labs">
            <h1>Labs</h1>
            <p>Bimbasri Paduru</p>
            <a
                href="https://github.com/bpaduru/kambaz-next-js"
                id="wd-github"
                target="_blank"
                rel="noreferrer"
            >
                My GitHub
            </a>
            <br />
            <a
                href="https://github.com/bpaduru/webdev-server"
                id="wd-server-github"
                target="_blank"
                rel="noreferrer"
            >
                Server GitHub
            </a>
            <br />
            <a
                href="https://webdev-server-ch6-ma2y.onrender.com"
                id="wd-server-url"
                target="_blank"
                rel="noreferrer"
            >
                Server URL
            </a>
            <ul>
                <li>
                    <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
                </li>
                <li>
                    <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
                </li>
                <li>
                    <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
                </li>
                <li>
                    <Link href="/labs/lab4">Lab 4: Client State</Link>
                </li>
                <li>
                    <Link href="/labs/lab5">Lab 5: HTTP Servers</Link>
                </li>
                <li>
                    <Link href="/labs/lab6">Lab 6: MongoDB</Link>
                </li>
            </ul>
        </div>
    );
}