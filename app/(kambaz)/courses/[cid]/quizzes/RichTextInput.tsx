"use client";
import { useRef, useEffect } from "react";

export default function RichTextInput({
                                          value,
                                          onChange,
                                      }: {
    value: string;
    onChange: (html: string) => void;
}) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (ref.current && ref.current.innerHTML !== value) {
            ref.current.innerHTML = value || "";
        }
    }, [value]);

    const format = (command: string) => {
        document.execCommand(command, false);
        if (ref.current) onChange(ref.current.innerHTML);
    };

    return (
        <div className="mb-3 rounded border border-neutral-300">
            <div className="flex gap-1 border-b border-neutral-300 bg-neutral-100 p-1">
                <button type="button" onClick={() => format("bold")} className="w-8 rounded px-2 py-1 font-bold hover:bg-neutral-200">
                    B
                </button>
                <button type="button" onClick={() => format("italic")} className="w-8 rounded px-2 py-1 italic hover:bg-neutral-200">
                    I
                </button>
                <button type="button" onClick={() => format("underline")} className="w-8 rounded px-2 py-1 underline hover:bg-neutral-200">
                    U
                </button>
            </div>
            <div
                ref={ref}
                contentEditable
                onInput={(e) => onChange((e.target as HTMLDivElement).innerHTML)}
                className="min-h-[80px] p-2 focus:outline-none"
            />
        </div>
    );
}