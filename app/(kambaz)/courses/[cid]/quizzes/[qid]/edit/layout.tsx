"use client";
import { useParams, usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, type ReactNode } from "react";
import { useAccountContext } from "../../../../../account/AccountContext";

export default function QuizEditorLayout({ children }: { children: ReactNode }) {
    const { cid, qid } = useParams();
    const courseId = String(cid);
    const quizId = String(qid);
    const pathname = usePathname();
    const onQuestionsTab = pathname?.includes("/questions");
    const router = useRouter();
    const { currentUser } = useAccountContext();

    useEffect(() => {
        if (currentUser && currentUser.role !== "FACULTY") {
            router.push(`/courses/${courseId}/quizzes/${quizId}`);
        }
    }, [currentUser, courseId, quizId, router]);

    if (!currentUser || currentUser.role !== "FACULTY") return null;

    return (
        <div id="wd-quiz-editor">
            <div className="mb-4 flex gap-4 border-b border-neutral-300">
                <Link
                    href={`/courses/${courseId}/quizzes/${quizId}/edit`}
                    id="wd-tab-details"
                    className={onQuestionsTab ? "border-b-2 border-transparent py-2 text-neutral-600" : "border-b-2 border-red-600 py-2 font-semibold"}
                >
                    Details
                </Link>
                <Link
                    href={`/courses/${courseId}/quizzes/${quizId}/edit/questions`}
                    id="wd-tab-questions"
                    className={onQuestionsTab ? "border-b-2 border-red-600 py-2 font-semibold" : "border-b-2 border-transparent py-2 text-neutral-600"}
                >
                    Questions
                </Link>
            </div>
            {children}
        </div>
    );
}