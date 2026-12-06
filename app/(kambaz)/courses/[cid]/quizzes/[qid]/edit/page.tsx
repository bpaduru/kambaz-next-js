"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../../client";
import type { Quiz } from "../../types";
import RichTextInput from "../../RichTextInput";

function toDateInputValue(value?: string) {
    if (!value) return "";
    return new Date(value).toISOString().slice(0, 16);
}

export default function QuizDetailsEditor() {
    const { cid, qid } = useParams();
    const courseId = String(cid);
    const quizId = String(qid);
    const router = useRouter();
    const [quiz, setQuiz] = useState<Quiz | null>(null);

    useEffect(() => {
        client.findQuizById(quizId).then(setQuiz);
    }, [quizId]);

    const update = (updates: Partial<Quiz>) => {
        if (!quiz) return;
        setQuiz({ ...quiz, ...updates });
    };

    const save = async (publish?: boolean) => {
        if (!quiz) return;
        const toSave = publish ? { ...quiz, published: true } : quiz;
        await client.updateQuiz(toSave);
        if (publish) {
            router.push(`/courses/${courseId}/quizzes`);
        } else {
            router.push(`/courses/${courseId}/quizzes/${quizId}`);
        }
    };

    const cancel = () => {
        router.push(`/courses/${courseId}/quizzes`);
    };

    if (!quiz) return null;

    return (
        <div id="wd-quiz-details-editor" className="max-w-2xl">
            <label htmlFor="wd-quiz-title" className="mb-1 block text-sm font-medium">Title</label>
            <input
                id="wd-quiz-title"
                value={quiz.title}
                onChange={(e) => update({ title: e.target.value })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            />

            <label className="mb-1 block text-sm font-medium">Description</label>
            <RichTextInput value={quiz.description} onChange={(html) => update({ description: html })} />

            <label htmlFor="wd-quiz-type" className="mb-1 block text-sm font-medium">Quiz Type</label>
            <select
                id="wd-quiz-type"
                value={quiz.quizType}
                onChange={(e) => update({ quizType: e.target.value as Quiz["quizType"] })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            >
                <option value="GRADED_QUIZ">Graded Quiz</option>
                <option value="PRACTICE_QUIZ">Practice Quiz</option>
                <option value="GRADED_SURVEY">Graded Survey</option>
                <option value="UNGRADED_SURVEY">Ungraded Survey</option>
            </select>

            <label htmlFor="wd-points" className="mb-1 block text-sm font-medium">Points (sum of questions)</label>
            <input id="wd-points" readOnly value={quiz.points} className="mb-3 w-full rounded border border-neutral-300 bg-neutral-100 p-2" />

            <label htmlFor="wd-assignment-group" className="mb-1 block text-sm font-medium">Assignment Group</label>
            <select
                id="wd-assignment-group"
                value={quiz.assignmentGroup}
                onChange={(e) => update({ assignmentGroup: e.target.value as Quiz["assignmentGroup"] })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            >
                <option value="QUIZZES">Quizzes</option>
                <option value="EXAMS">Exams</option>
                <option value="ASSIGNMENTS">Assignments</option>
                <option value="PROJECT">Project</option>
            </select>

            <label htmlFor="wd-shuffle" className="mb-1 block text-sm font-medium">Shuffle Answers</label>
            <select
                id="wd-shuffle"
                value={quiz.shuffleAnswers ? "yes" : "no"}
                onChange={(e) => update({ shuffleAnswers: e.target.value === "yes" })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            >
                <option value="yes">Yes</option>
                <option value="no">No</option>
            </select>

            <label htmlFor="wd-time-limit" className="mb-1 block text-sm font-medium">Time Limit (minutes)</label>
            <input
                id="wd-time-limit"
                type="number"
                value={quiz.timeLimit}
                onChange={(e) => update({ timeLimit: Number(e.target.value) })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            />

            <label htmlFor="wd-multiple-attempts" className="mb-1 block text-sm font-medium">Multiple Attempts</label>
            <select
                id="wd-multiple-attempts"
                value={quiz.multipleAttempts ? "yes" : "no"}
                onChange={(e) => update({ multipleAttempts: e.target.value === "yes" })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            >
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>

            {quiz.multipleAttempts && (
                <>
                    <label htmlFor="wd-how-many-attempts" className="mb-1 block text-sm font-medium">How Many Attempts</label>
                    <input
                        id="wd-how-many-attempts"
                        type="number"
                        value={quiz.howManyAttempts}
                        onChange={(e) => update({ howManyAttempts: Number(e.target.value) })}
                        className="mb-3 w-full rounded border border-neutral-300 p-2"
                    />
                </>
            )}

            <label htmlFor="wd-show-correct" className="mb-1 block text-sm font-medium">Show Correct Answers</label>
            <select
                id="wd-show-correct"
                value={quiz.showCorrectAnswers}
                onChange={(e) => update({ showCorrectAnswers: e.target.value })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            >
                <option value="Immediately">Immediately</option>
                <option value="Never">Never</option>
            </select>

            <label htmlFor="wd-access-code" className="mb-1 block text-sm font-medium">Access Code</label>
            <input
                id="wd-access-code"
                value={quiz.accessCode}
                onChange={(e) => update({ accessCode: e.target.value })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            />

            <label htmlFor="wd-one-question" className="mb-1 block text-sm font-medium">One Question at a Time</label>
            <select
                id="wd-one-question"
                value={quiz.oneQuestionAtATime ? "yes" : "no"}
                onChange={(e) => update({ oneQuestionAtATime: e.target.value === "yes" })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            >
                <option value="yes">Yes</option>
                <option value="no">No</option>
            </select>

            <label htmlFor="wd-webcam" className="mb-1 block text-sm font-medium">Webcam Required</label>
            <select
                id="wd-webcam"
                value={quiz.webcamRequired ? "yes" : "no"}
                onChange={(e) => update({ webcamRequired: e.target.value === "yes" })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            >
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>

            <label htmlFor="wd-lock-questions" className="mb-1 block text-sm font-medium">Lock Questions After Answering</label>
            <select
                id="wd-lock-questions"
                value={quiz.lockQuestionsAfterAnswering ? "yes" : "no"}
                onChange={(e) => update({ lockQuestionsAfterAnswering: e.target.value === "yes" })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            >
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>

            <label htmlFor="wd-due-date" className="mb-1 block text-sm font-medium">Due Date</label>
            <input
                id="wd-due-date"
                type="datetime-local"
                value={toDateInputValue(quiz.dueDate)}
                onChange={(e) => update({ dueDate: e.target.value })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            />

            <label htmlFor="wd-available-date" className="mb-1 block text-sm font-medium">Available Date</label>
            <input
                id="wd-available-date"
                type="datetime-local"
                value={toDateInputValue(quiz.availableDate)}
                onChange={(e) => update({ availableDate: e.target.value })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            />

            <label htmlFor="wd-until-date" className="mb-1 block text-sm font-medium">Until Date</label>
            <input
                id="wd-until-date"
                type="datetime-local"
                value={toDateInputValue(quiz.untilDate)}
                onChange={(e) => update({ untilDate: e.target.value })}
                className="mb-3 w-full rounded border border-neutral-300 p-2"
            />

            <div className="mt-4 flex gap-2">
                <button type="button" id="wd-cancel-quiz" onClick={cancel} className="rounded border border-neutral-400 px-4 py-2">
                    Cancel
                </button>
                <button type="button" id="wd-save-quiz" onClick={() => save()} className="rounded bg-blue-600 px-4 py-2 text-white">
                    Save
                </button>
                <button type="button" id="wd-save-publish-quiz" onClick={() => save(true)} className="rounded bg-red-600 px-4 py-2 text-white">
                    Save and Publish
                </button>
            </div>
        </div>
    );
}