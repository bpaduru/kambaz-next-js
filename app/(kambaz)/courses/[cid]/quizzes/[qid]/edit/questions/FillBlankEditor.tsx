"use client";
import { useState } from "react";
import type { Question } from "./types";
import RichTextInput from "../../../RichTextInput";

export default function FillBlankEditor({
                                            question,
                                            onSave,
                                            onCancel,
                                        }: {
    question: Question;
    onSave: (q: Question) => void;
    onCancel: () => void;
}) {
    const [draft, setDraft] = useState(question);

    const setAnswer = (index: number, value: string) => {
        const possibleAnswers = draft.possibleAnswers.map((a, i) => (i === index ? value : a));
        setDraft({ ...draft, possibleAnswers });
    };

    const addAnswer = () => {
        setDraft({ ...draft, possibleAnswers: [...draft.possibleAnswers, ""] });
    };

    const removeAnswer = (index: number) => {
        setDraft({ ...draft, possibleAnswers: draft.possibleAnswers.filter((_, i) => i !== index) });
    };

    return (
        <div className="rounded border border-neutral-300 p-3">
            <label className="mb-1 block text-sm font-medium">Title</label>
            <input
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="mb-2 w-full rounded border border-neutral-300 p-2"
            />
            <label className="mb-1 block text-sm font-medium">Points</label>
            <input
                type="number"
                value={draft.points}
                onChange={(e) => setDraft({ ...draft, points: Number(e.target.value) })}
                className="mb-2 w-32 rounded border border-neutral-300 p-2"
            />
            <label className="mb-1 block text-sm font-medium">Question</label>
            <RichTextInput value={draft.question} onChange={(html) => setDraft({ ...draft, question: html })} />
            <label className="mb-1 block text-sm font-medium">Possible Correct Answers (case insensitive)</label>
            {draft.possibleAnswers.map((answer, index) => (
                <div key={index} className="mb-1 flex items-center gap-2">
                    <input
                        value={answer}
                        onChange={(e) => setAnswer(index, e.target.value)}
                        className="flex-1 rounded border border-neutral-300 p-2"
                    />
                    <button type="button" onClick={() => removeAnswer(index)} className="text-red-600">
                        Remove
                    </button>
                </div>
            ))}
            <button type="button" onClick={addAnswer} className="mb-3 rounded border border-neutral-400 px-2 py-1 text-sm">
                Add Answer
            </button>
            <div className="flex gap-2">
                <button type="button" onClick={onCancel} className="rounded border border-neutral-400 px-3 py-1.5">
                    Cancel
                </button>
                <button type="button" onClick={() => onSave(draft)} className="rounded bg-blue-600 px-3 py-1.5 text-white">
                    Save
                </button>
            </div>
        </div>
    );
}