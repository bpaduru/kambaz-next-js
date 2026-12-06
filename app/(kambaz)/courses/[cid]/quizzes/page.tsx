"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaPlus } from "react-icons/fa";
import * as client from "../../client";
import { useAccountContext } from "../../../account/AccountContext";

type Quiz = {
    _id: string;
    title: string;
    points: number;
    dueDate?: string;
    availableDate?: string;
    untilDate?: string;
    published: boolean;
};

function availabilityLabel(quiz: Quiz) {
    const now = new Date();
    const available = quiz.availableDate ? new Date(quiz.availableDate) : null;
    const until = quiz.untilDate ? new Date(quiz.untilDate) : null;
    if (until && now > until) return "Closed";
    if (available && now < available) {
        return `Not available until ${available.toLocaleDateString()}`;
    }
    return "Available";
}

export default function Quizzes() {
    const { cid } = useParams();
    const courseId = String(cid);
    const router = useRouter();
    const { currentUser } = useAccountContext();
    const isFaculty = currentUser?.role === "FACULTY";
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);
    const [questionCounts, setQuestionCounts] = useState<Record<string, number>>({});
    const [scores, setScores] = useState<Record<string, number | null>>({});
    const [menuOpenFor, setMenuOpenFor] = useState<string | null>(null);
    const [sortSubmenuOpen, setSortSubmenuOpen] = useState(false);
    const [sortBy, setSortBy] = useState<"name" | "due" | "available">("name");

    const loadQuizzes = async () => {
        const list = await client.findQuizzesForCourse(courseId);
        setQuizzes(list);

        const counts: Record<string, number> = {};
        for (const quiz of list) {
            const questions = await client.findQuestionsForQuiz(quiz._id);
            counts[quiz._id] = questions.length;
        }
        setQuestionCounts(counts);

        if (currentUser && !isFaculty) {
            const scoreMap: Record<string, number | null> = {};
            for (const quiz of list) {
                try {
                    const result = await client.findMyAttempt(quiz._id);
                    scoreMap[quiz._id] = result.lastAttempt ? result.lastAttempt.score : null;
                } catch {
                    scoreMap[quiz._id] = null;
                }
            }
            setScores(scoreMap);
        }
    };

    useEffect(() => {
        loadQuizzes();
    }, [courseId, currentUser]);

    const addQuiz = async () => {
        const created = await client.createQuizForCourse(courseId, {});
        router.push(`/courses/${courseId}/quizzes/${created._id}`);
    };

    const togglePublish = async (quiz: Quiz) => {
        await client.updateQuiz({ ...quiz, published: !quiz.published });
        await loadQuizzes();
    };

    const removeQuiz = async (quizId: string) => {
        await client.deleteQuiz(quizId);
        setMenuOpenFor(null);
        await loadQuizzes();
    };

    const closeMenu = () => {
        setMenuOpenFor(null);
        setSortSubmenuOpen(false);
    };

    const applySort = (next: "name" | "due" | "available") => {
        setSortBy(next);
        closeMenu();
    };

    const sortedQuizzes = [...quizzes].sort((a, b) => {
        if (sortBy === "name") return a.title.localeCompare(b.title);
        if (sortBy === "due") {
            return (a.dueDate ? new Date(a.dueDate).getTime() : Infinity) -
                (b.dueDate ? new Date(b.dueDate).getTime() : Infinity);
        }
        return (a.availableDate ? new Date(a.availableDate).getTime() : Infinity) -
            (b.availableDate ? new Date(b.availableDate).getTime() : Infinity);
    });

    return (
        <div id="wd-quizzes">
            {isFaculty && (
                <div className="mb-3 flex justify-end">
                    <button
                        type="button"
                        id="wd-add-quiz-btn"
                        onClick={addQuiz}
                        className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
                    >
                        <FaPlus /> Quiz
                    </button>
                </div>
            )}

            {quizzes.length === 0 && (
                <p id="wd-no-quizzes-message">
                    No quizzes yet. {isFaculty ? "Click + Quiz to create one." : "Check back later."}
                </p>
            )}

            <ul id="wd-quiz-list" className="m-0 list-none p-0">
                {sortedQuizzes.map((quiz) => (
                    <li key={quiz._id} className="mb-2 flex items-center justify-between rounded border border-neutral-200 p-3">
                        <div>
                            <button
                                type="button"
                                id={`wd-quiz-title-${quiz._id}`}
                                className="bg-transparent p-0 text-left font-semibold text-blue-700 underline"
                                onClick={() => router.push(`/courses/${courseId}/quizzes/${quiz._id}`)}
                            >
                                {quiz.title}
                            </button>
                            <div className="text-sm text-neutral-600">
                                {availabilityLabel(quiz)} · Due {quiz.dueDate ? new Date(quiz.dueDate).toLocaleDateString() : "no due date"} ·{" "}
                                {quiz.points} pts · {questionCounts[quiz._id] ?? 0} questions
                                {!isFaculty && scores[quiz._id] != null && <> · Last score: {scores[quiz._id]}</>}
                            </div>
                        </div>

                        {isFaculty ? (
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    id={`wd-publish-toggle-${quiz._id}`}
                                    onClick={() => togglePublish(quiz)}
                                    className="text-2xl"
                                    title={quiz.published ? "Unpublish" : "Publish"}
                                >
                                    {quiz.published ? "✅" : "🚫"}
                                </button>
                                <div className="relative">
                                    <button
                                        type="button"
                                        id={`wd-quiz-menu-${quiz._id}`}
                                        onClick={() => {
                                            setMenuOpenFor(menuOpenFor === quiz._id ? null : quiz._id);
                                            setSortSubmenuOpen(false);
                                        }}
                                        className="px-2 text-xl"
                                    >
                                        ⋮
                                    </button>
                                    {menuOpenFor === quiz._id && (
                                        <div className="absolute right-0 z-10 w-44 rounded border border-neutral-200 bg-white shadow">
                                            <button
                                                type="button"
                                                className="block w-full px-3 py-2 text-left text-sm hover:bg-neutral-100"
                                                onClick={() => router.push(`/courses/${courseId}/quizzes/${quiz._id}`)}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                className="block w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-neutral-100"
                                                onClick={() => removeQuiz(quiz._id)}
                                            >
                                                Delete
                                            </button>
                                            <button
                                                type="button"
                                                className="block w-full px-3 py-2 text-left text-sm hover:bg-neutral-100"
                                                onClick={() => togglePublish(quiz)}
                                            >
                                                {quiz.published ? "Unpublish" : "Publish"}
                                            </button>
                                            <button
                                                type="button"
                                                id={`wd-sort-submenu-${quiz._id}`}
                                                className="block w-full px-3 py-2 text-left text-sm hover:bg-neutral-100"
                                                onClick={() => setSortSubmenuOpen(!sortSubmenuOpen)}
                                            >
                                                Sort ▸
                                            </button>
                                            {sortSubmenuOpen && (
                                                <div className="border-t border-neutral-200">
                                                    <button
                                                        type="button"
                                                        id="wd-sort-by-name"
                                                        className="block w-full px-5 py-2 text-left text-sm hover:bg-neutral-100"
                                                        onClick={() => applySort("name")}
                                                    >
                                                        Name
                                                    </button>
                                                    <button
                                                        type="button"
                                                        id="wd-sort-by-due"
                                                        className="block w-full px-5 py-2 text-left text-sm hover:bg-neutral-100"
                                                        onClick={() => applySort("due")}
                                                    >
                                                        Due Date
                                                    </button>
                                                    <button
                                                        type="button"
                                                        id="wd-sort-by-available"
                                                        className="block w-full px-5 py-2 text-left text-sm hover:bg-neutral-100"
                                                        onClick={() => applySort("available")}
                                                    >
                                                        Available Date
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ) : (
                            quiz.published && (
                                <button
                                    type="button"
                                    id={`wd-take-quiz-${quiz._id}`}
                                    onClick={() => router.push(`/courses/${courseId}/quizzes/${quiz._id}/take`)}
                                    className="rounded bg-green-600 px-3 py-1.5 text-sm font-medium text-white"
                                >
                                    Start Quiz
                                </button>
                            )
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}