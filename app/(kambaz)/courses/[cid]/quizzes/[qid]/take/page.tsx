"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../../client";

type Question = {
    _id: string;
    type: "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_BLANK";
    title: string;
    points: number;
    question: string;
    choices: { text: string; correct: boolean }[];
};

type AttemptAnswer = { question: string; answer: string; correct: boolean };
type Attempt = { score: number; answers: AttemptAnswer[]; submittedAt: string };

export default function TakeQuiz() {
    const { cid, qid } = useParams();
    const courseId = String(cid);
    const quizId = String(qid);
    const router = useRouter();
    const [quiz, setQuiz] = useState<{ points: number; howManyAttempts: number; multipleAttempts: boolean; showCorrectAnswers: string } | null>(null);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [lastAttempt, setLastAttempt] = useState<Attempt | null>(null);
    const [attemptCount, setAttemptCount] = useState(0);
    const [showForm, setShowForm] = useState(false);

    const load = async () => {
        const quizData = await client.findQuizById(quizId);
        setQuiz(quizData);
        const questionsData = await client.findQuestionsForQuiz(quizId);
        setQuestions(questionsData);
        const result = await client.findMyAttempt(quizId);
        setLastAttempt(result.lastAttempt);
        setAttemptCount(result.attemptCount);
    };

    useEffect(() => {
        load();
    }, [quizId]);

    const maxAttempts = quiz?.multipleAttempts ? quiz.howManyAttempts : 1;
    const attemptsLeft = maxAttempts - attemptCount;
    const canShowAnswers = quiz?.showCorrectAnswers !== "Never";

    const setAnswer = (questionId: string, value: string) => {
        setAnswers({ ...answers, [questionId]: value });
    };

    const submit = async () => {
        await client.submitAttempt(quizId, answers);
        setShowForm(false);
        setAnswers({});
        await load();
    };

    if (!quiz) return null;

    if (showForm) {
        return (
            <div id="wd-take-quiz-form">
                {questions.map((question) => (
                    <div key={question._id} className="mb-3 rounded border border-neutral-200 p-3">
                        <p className="font-semibold">
                            {question.title} ({question.points} pts)
                        </p>
                        <div dangerouslySetInnerHTML={{ __html: question.question }} />
                        {question.type === "MULTIPLE_CHOICE" &&
                            question.choices.map((choice, index) => (
                                <label key={index} className="block">
                                    <input
                                        type="radio"
                                        name={question._id}
                                        checked={answers[question._id] === choice.text}
                                        onChange={() => setAnswer(question._id, choice.text)}
                                    />{" "}
                                    {choice.text}
                                </label>
                            ))}
                        {question.type === "TRUE_FALSE" && (
                            <div className="flex gap-4">
                                <label>
                                    <input type="radio" name={question._id} checked={answers[question._id] === "true"} onChange={() => setAnswer(question._id, "true")} /> True
                                </label>
                                <label>
                                    <input type="radio" name={question._id} checked={answers[question._id] === "false"} onChange={() => setAnswer(question._id, "false")} /> False
                                </label>
                            </div>
                        )}
                        {question.type === "FILL_BLANK" && (
                            <input
                                value={answers[question._id] ?? ""}
                                onChange={(e) => setAnswer(question._id, e.target.value)}
                                className="rounded border border-neutral-300 p-2"
                            />
                        )}
                    </div>
                ))}
                <button type="button" id="wd-submit-quiz" onClick={submit} className="rounded bg-blue-600 px-4 py-2 text-white">
                    Submit Quiz
                </button>
            </div>
        );
    }

    return (
        <div id="wd-take-quiz-landing">
            <h3>Quiz</h3>
            <p>Total points: {quiz.points}</p>
            <p>Attempts used: {attemptCount} / {maxAttempts}</p>

            {lastAttempt && (
                <div className="mb-4">
                    <p id="wd-last-score" className="text-lg font-semibold">
                        Last score: {lastAttempt.score} / {quiz.points}
                    </p>
                    <p className="text-sm text-neutral-600">
                        Submitted {new Date(lastAttempt.submittedAt).toLocaleString()}
                    </p>
                    {canShowAnswers ? (
                        <ul className="m-0 list-none p-0">
                            {questions.map((question) => {
                                const given = lastAttempt.answers.find((a) => a.question === question._id);
                                return (
                                    <li
                                        key={question._id}
                                        className={given?.correct ? "mb-2 rounded border-2 border-green-500 p-2" : "mb-2 rounded border-2 border-red-500 p-2"}
                                    >
                                        <p className="font-semibold">
                                            {question.title} {given?.correct ? "✓" : "✗"}
                                        </p>
                                        <p>Your answer: {given?.answer}</p>
                                    </li>
                                );
                            })}
                        </ul>
                    ) : (
                        <p id="wd-answers-hidden" className="text-sm text-neutral-600">
                            Correct answers are not shown for this quiz.
                        </p>
                    )}
                </div>
            )}

            {attemptsLeft > 0 ? (
                <button type="button" id="wd-start-attempt" onClick={() => setShowForm(true)} className="rounded bg-green-600 px-4 py-2 text-white">
                    {lastAttempt ? "Retake Quiz" : "Start Quiz"}
                </button>
            ) : (
                <p>You have used all your attempts for this quiz.</p>
            )}

            <button type="button" onClick={() => router.push(`/courses/${courseId}/quizzes`)} className="ms-2 rounded border border-neutral-400 px-4 py-2">
                Back to Quizzes
            </button>
        </div>
    );
}