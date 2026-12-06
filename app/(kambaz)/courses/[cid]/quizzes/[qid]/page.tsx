"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../client";
import { useAccountContext } from "../../../../account/AccountContext";
import type { Quiz } from "../types";

export default function QuizDetails() {
    const { cid, qid } = useParams();
    const courseId = String(cid);
    const quizId = String(qid);
    const router = useRouter();
    const { currentUser } = useAccountContext();
    const isFaculty = currentUser?.role === "FACULTY";
    const [quiz, setQuiz] = useState<Quiz | null>(null);

    useEffect(() => {
        client.findQuizById(quizId).then(setQuiz);
    }, [quizId]);

    if (!quiz) return null;

    if (!isFaculty) {
        return (
            <div id="wd-quiz-details-student">
                <h3>{quiz.title}</h3>
                <div dangerouslySetInnerHTML={{ __html: quiz.description }} />
                <p>
                    {quiz.points} points · Time limit {quiz.timeLimit} minutes
                </p>
                <button
                    type="button"
                    id="wd-start-quiz-btn"
                    onClick={() => router.push(`/courses/${courseId}/quizzes/${quizId}/take`)}
                    className="rounded bg-green-600 px-4 py-2 text-white"
                >
                    Start Quiz
                </button>
            </div>
        );
    }

    const row = (label: string, value: string) => (
        <div className="mb-1 flex gap-2">
            <span className="w-48 font-semibold">{label}</span>
            <span>{value}</span>
        </div>
    );

    return (
        <div id="wd-quiz-details">
            <h3 className="mb-3">{quiz.title}</h3>
            {row("Quiz Type", quiz.quizType)}
            {row("Points", String(quiz.points))}
            {row("Assignment Group", quiz.assignmentGroup)}
            {row("Shuffle Answers", quiz.shuffleAnswers ? "Yes" : "No")}
            {row("Time Limit", `${quiz.timeLimit} Minutes`)}
            {row("Multiple Attempts", quiz.multipleAttempts ? "Yes" : "No")}
            {row("How Many Attempts", String(quiz.howManyAttempts))}
            {row("Show Correct Answers", quiz.showCorrectAnswers)}
            {row("Access Code", quiz.accessCode || "(none)")}
            {row("One Question at a Time", quiz.oneQuestionAtATime ? "Yes" : "No")}
            {row("Webcam Required", quiz.webcamRequired ? "Yes" : "No")}
            {row("Lock Questions After Answering", quiz.lockQuestionsAfterAnswering ? "Yes" : "No")}
            {row("Due", quiz.dueDate ? new Date(quiz.dueDate).toLocaleString() : "(none)")}
            {row("Available", quiz.availableDate ? new Date(quiz.availableDate).toLocaleString() : "(none)")}
            {row("Until", quiz.untilDate ? new Date(quiz.untilDate).toLocaleString() : "(none)")}

            <div className="mt-4 flex gap-2">
                <button
                    type="button"
                    id="wd-preview-quiz-btn"
                    onClick={() => router.push(`/courses/${courseId}/quizzes/${quizId}/preview`)}
                    className="rounded border border-neutral-400 px-4 py-2"
                >
                    Preview
                </button>
                <button
                    type="button"
                    id="wd-edit-quiz-btn"
                    onClick={() => router.push(`/courses/${courseId}/quizzes/${quizId}/edit`)}
                    className="rounded bg-blue-600 px-4 py-2 text-white"
                >
                    Edit
                </button>
            </div>
        </div>
    );
}