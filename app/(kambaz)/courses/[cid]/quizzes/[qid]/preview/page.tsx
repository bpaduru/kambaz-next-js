"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../../client";
import { useAccountContext } from "../../../../../account/AccountContext";

type Question = {
    _id: string;
    type: "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_BLANK";
    title: string;
    points: number;
    question: string;
    choices: { text: string; correct: boolean }[];
    trueFalseAnswer: boolean;
    possibleAnswers: string[];
};

function gradeAnswer(question: Question, answer: string) {
    if (question.type === "MULTIPLE_CHOICE") {
        const correctChoice = question.choices.find((c) => c.correct);
        return !!correctChoice && correctChoice.text === answer;
    }
    if (question.type === "TRUE_FALSE") {
        return String(question.trueFalseAnswer) === answer;
    }
    const normalized = (answer || "").trim().toLowerCase();
    return question.possibleAnswers.some((a) => a.trim().toLowerCase() === normalized);
}

export default function QuizPreview() {
    const { cid, qid } = useParams();
    const courseId = String(cid);
    const quizId = String(qid);
    const router = useRouter();
    const { currentUser } = useAccountContext();
    const [questions, setQuestions] = useState<Question[]>([]);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        client.findQuestionsForQuiz(quizId).then(setQuestions);
    }, [quizId]);

    useEffect(() => {
        if (currentUser && currentUser.role !== "FACULTY") {
            router.push(`/courses/${courseId}/quizzes/${quizId}`);
        }
    }, [currentUser, courseId, quizId, router]);

    if (!currentUser || currentUser.role !== "FACULTY") return null;

    const setAnswer = (questionId: string, value: string) => {
        setAnswers({ ...answers, [questionId]: value });
    };

    const score = questions.reduce(
        (sum, q) => sum + (gradeAnswer(q, answers[q._id] ?? "") ? q.points : 0),
        0,
    );
    const totalPoints = questions.reduce((sum, q) => sum + q.points, 0);

    return (
        <div id="wd-quiz-preview">
            <div className="mb-3 flex items-center justify-between">
                <h3>Preview</h3>
                <button
                    type="button"
                    id="wd-edit-quiz-from-preview"
                    onClick={() => router.push(`/courses/${courseId}/quizzes/${qid}/edit/questions`)}
                    className="rounded border border-neutral-400 px-3 py-1.5 text-sm"
                >
                    Edit Quiz
                </button>
            </div>

            {questions.map((question) => {
                const given = answers[question._id] ?? "";
                const correct = submitted ? gradeAnswer(question, given) : null;
                return (
                    <div
                        key={question._id}
                        className={
                            submitted
                                ? correct
                                    ? "mb-3 rounded border-2 border-green-500 p-3"
                                    : "mb-3 rounded border-2 border-red-500 p-3"
                                : "mb-3 rounded border border-neutral-200 p-3"
                        }
                    >
                        <p className="font-semibold">
                            {question.title} ({question.points} pts) {submitted && (correct ? "✓" : "✗")}
                        </p>
                        <div dangerouslySetInnerHTML={{ __html: question.question }} />

                        {question.type === "MULTIPLE_CHOICE" &&
                            question.choices.map((choice, index) => (
                                <label key={index} className="block">
                                    <input
                                        type="radio"
                                        name={question._id}
                                        checked={given === choice.text}
                                        onChange={() => setAnswer(question._id, choice.text)}
                                        disabled={submitted}
                                    />{" "}
                                    {choice.text}
                                </label>
                            ))}

                        {question.type === "TRUE_FALSE" && (
                            <div className="flex gap-4">
                                <label>
                                    <input
                                        type="radio"
                                        name={question._id}
                                        checked={given === "true"}
                                        onChange={() => setAnswer(question._id, "true")}
                                        disabled={submitted}
                                    />{" "}
                                    True
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name={question._id}
                                        checked={given === "false"}
                                        onChange={() => setAnswer(question._id, "false")}
                                        disabled={submitted}
                                    />{" "}
                                    False
                                </label>
                            </div>
                        )}

                        {question.type === "FILL_BLANK" && (
                            <input
                                value={given}
                                onChange={(e) => setAnswer(question._id, e.target.value)}
                                disabled={submitted}
                                className="rounded border border-neutral-300 p-2"
                            />
                        )}
                    </div>
                );
            })}

            {!submitted ? (
                <button type="button" id="wd-submit-preview" onClick={() => setSubmitted(true)} className="rounded bg-blue-600 px-4 py-2 text-white">
                    Submit
                </button>
            ) : (
                <p id="wd-preview-score" className="text-lg font-semibold">
                    Score: {score} / {totalPoints}
                </p>
            )}
        </div>
    );
}