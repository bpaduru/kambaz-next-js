"use client";
import { useState } from "react";
import type { Question } from "./types";
import RichTextInput from "../../../RichTextInput";

export default function TrueFalseEditor({
                                            question,
                                            onSave,
                                            onCancel,
                                        }: {
    question: Question;
    onSave: (q: Question) => void;
    onCancel: () => void;
}) {
    const [draft, setDraft] = useState(question);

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
            <label className="mb-1 block text-sm font-medium">Correct Answer</label>
            <div className="mb-3 flex gap-4">
                <label className="flex items-center gap-1">
                    <input
                        type="radio"
                        checked={draft.trueFalseAnswer === true}
                        onChange={() => setDraft({ ...draft, trueFalseAnswer: true })}
                    />
                    True
                </label>
                <label className="flex items-center gap-1">
                    <input
                        type="radio"
                        checked={draft.trueFalseAnswer === false}
                        onChange={() => setDraft({ ...draft, trueFalseAnswer: false })}
                    />
                    False
                </label>
            </div>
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