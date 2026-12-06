"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import * as client from "../../../../../client";
import MultipleChoiceEditor from "./MultipleChoiceEditor";
import TrueFalseEditor from "./TrueFalseEditor";
import FillBlankEditor from "./FillBlankEditor";
import type { Question } from "./types";

export default function QuestionsEditor() {
    const { qid } = useParams();
    const quizId = String(qid);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [points, setPoints] = useState(0);

    const load = async () => {
        const list = await client.findQuestionsForQuiz(quizId);
        setQuestions(list);
        setPoints(list.reduce((sum: number, q: Question) => sum + (q.points || 0), 0));
    };

    useEffect(() => {
        load();
    }, [quizId]);

    const addQuestion = async () => {
        const created = await client.createQuestionForQuiz(quizId, {});
        setQuestions([...questions, { ...created, editing: false }]);
    };

    const setEditing = (questionId: string, editing: boolean) => {
        setQuestions(questions.map((q) => (q._id === questionId ? { ...q, editing } : q)));
    };

    const changeType = async (question: Question, type: Question["type"]) => {
        const updates: Partial<Question> =
            type === "MULTIPLE_CHOICE"
                ? { type, choices: [{ text: "Choice 1", correct: true }, { text: "Choice 2", correct: false }] }
                : type === "TRUE_FALSE"
                    ? { type, trueFalseAnswer: true }
                    : { type, possibleAnswers: [""] };
        await client.updateQuestion({ ...question, ...updates });
        await load();
    };

    const saveQuestion = async (question: Question) => {
        await client.updateQuestion({ ...question, editing: false });
        await load();
    };

    const removeQuestion = async (questionId: string) => {
        await client.deleteQuestion(quizId, questionId);
        await load();
    };

    return (
        <div id="wd-questions-editor">
            <div className="mb-3 flex items-center justify-between">
        <span id="wd-quiz-points" className="font-semibold">
          Points: {points}
        </span>
                <button type="button" onClick={addQuestion} id="wd-new-question-btn" className="rounded bg-red-600 px-3 py-1.5 text-sm text-white">
                    + New Question
                </button>
            </div>

            {questions.length === 0 && <p>No questions yet. Click New Question to add one.</p>}

            <ul className="m-0 list-none p-0">
                {questions.map((question) => (
                    <li key={question._id} className="mb-3 rounded border border-neutral-200 p-3">
                        {question.editing ? (
                            <div>
                                <label className="mb-1 block text-sm font-medium">Question Type</label>
                                <select
                                    value={question.type}
                                    onChange={(e) => changeType(question, e.target.value as Question["type"])}
                                    className="mb-2 w-full rounded border border-neutral-300 p-2"
                                >
                                    <option value="MULTIPLE_CHOICE">Multiple Choice</option>
                                    <option value="TRUE_FALSE">True/False</option>
                                    <option value="FILL_BLANK">Fill in the Blank</option>
                                </select>

                                {question.type === "MULTIPLE_CHOICE" && (
                                    <MultipleChoiceEditor
                                        question={question}
                                        onSave={saveQuestion}
                                        onCancel={() => setEditing(question._id, false)}
                                    />
                                )}
                                {question.type === "TRUE_FALSE" && (
                                    <TrueFalseEditor
                                        question={question}
                                        onSave={saveQuestion}
                                        onCancel={() => setEditing(question._id, false)}
                                    />
                                )}
                                {question.type === "FILL_BLANK" && (
                                    <FillBlankEditor
                                        question={question}
                                        onSave={saveQuestion}
                                        onCancel={() => setEditing(question._id, false)}
                                    />
                                )}
                            </div>
                        ) : (
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold">{question.title}</span>
                                    <div className="flex gap-2">
                                        <button type="button" onClick={() => setEditing(question._id, true)} className="text-sm text-blue-700 underline">
                                            Edit
                                        </button>
                                        <button type="button" onClick={() => removeQuestion(question._id)} className="text-sm text-red-600 underline">
                                            Delete
                                        </button>
                                    </div>
                                </div>
                                <p className="text-sm text-neutral-600">
                                    {question.type} · {question.points} pts
                                </p>
                                <p>{question.question}</p>
                            </div>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}