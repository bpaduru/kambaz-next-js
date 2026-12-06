import Link from "next/link";

export default function ProjectLandingPage() {
    return (
        <div id="wd-project-landing" className="mx-auto max-w-2xl p-6">
            <h1 className="mb-4 text-2xl font-bold text-white">Kambaz Quizzes — Final Project</h1>
            <p className="mb-6 text-sm text-neutral-300">CS5610 Web Development, Fall 2026</p>

            <h2 className="mb-2 text-lg font-semibold text-white">Team</h2>
            <p id="wd-team-member" className="mb-6 text-neutral-200">
                Bimbasri Paduru — Section 02
            </p>

            <h2 className="mb-2 text-lg font-semibold text-white">Repositories</h2>
            <ul className="mb-6 list-disc pl-5 text-neutral-200">
                <li>
                    <a
                        id="wd-frontend-repo"
                        href="https://github.com/bpaduru/kambaz-next-js"
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-400 underline"
                    >
                        Frontend (Next.js) GitHub repository
                    </a>
                </li>
                <li>
                    <a
                        id="wd-server-repo"
                        href="https://github.com/bpaduru/webdev-server"
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-400 underline"
                    >
                        Server (Express) GitHub repository
                    </a>
                </li>
            </ul>

            <Link href="/account/signin" id="wd-enter-app" className="rounded bg-red-600 px-4 py-2 text-white no-underline">
                Enter Kambaz
            </Link>
        </div>
    );
}