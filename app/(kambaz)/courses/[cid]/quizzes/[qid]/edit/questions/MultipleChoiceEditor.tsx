"use client";
import { useState } from "react";
import type { Question } from "./types";
import RichTextInput from "../../../RichTextInput";

export default function MultipleChoiceEditor({
                                                 question,
                                                 onSave,
                                                 onCancel,
                                             }: {
    question: Question;
    onSave: (q: Question) => void;
    onCancel: () => void;
}) {
    const [draft, setDraft] = useState(question);

    const setChoiceText = (index: number, text: string) => {
        const choices = draft.choices.map((c, i) => (i === index ? { ...c, text } : c));
        setDraft({ ...draft, choices });
    };

    const setCorrect = (index: number) => {
        const choices = draft.choices.map((c, i) => ({ ...c, correct: i === index }));
        setDraft({ ...draft, choices });
    };

    const addChoice = () => {
        setDraft({ ...draft, choices: [...draft.choices, { text: "", correct: false }] });
    };

    const removeChoice = (index: number) => {
        setDraft({ ...draft, choices: draft.choices.filter((_, i) => i !== index) });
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
            <label className="mb-1 block text-sm font-medium">Choices</label>
            {draft.choices.map((choice, index) => (
                <div key={index} className="mb-1 flex items-center gap-2">
                    <input
                        type="radio"
                        checked={choice.correct}
                        onChange={() => setCorrect(index)}
                    />
                    <input
                        value={choice.text}
                        onChange={(e) => setChoiceText(index, e.target.value)}
                        className="flex-1 rounded border border-neutral-300 p-2"
                    />
                    <button type="button" onClick={() => removeChoice(index)} className="text-red-600">
                        Remove
                    </button>
                </div>
            ))}
            <button type="button" onClick={addChoice} className="mb-3 rounded border border-neutral-400 px-2 py-1 text-sm">
                Add Choice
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