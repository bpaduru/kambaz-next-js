"use client";
import { ReactNode } from "react";
import ModuleControlButtons from "./ModuleControlButtons";

type CourseModule = {
    _id: string;
    name: string;
    description: string;
    course: string;
    lessons?: { _id: string; name: string }[];
    editing?: boolean;
};

export default function Module({
                                   module,
                                   children,
                                   deleteModule,
                                   editModule,
                                   updateModule,
                               }: {
    module: CourseModule;
    children?: ReactNode;
    deleteModule: (moduleId: string) => void;
    editModule: (moduleId: string) => void;
    updateModule: (module: CourseModule) => void;
}) {
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        updateModule({ ...module, name: e.target.value, editing: false });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            const target = e.target as HTMLInputElement;
            updateModule({ ...module, name: target.value, editing: false });
        }
    };

    return (
        <div className="mb-3 rounded border border-gray-300">
            <div className="flex items-center justify-between border-b border-gray-300 bg-gray-100 p-2 font-semibold">
                {module.editing ? (
                    <input
                        className="flex-1 rounded border border-neutral-300 px-2 py-1 text-sm font-normal"
                        defaultValue={module.name}
                        id={`wd-module-name-${module._id}`}
                        onBlur={handleBlur}
                        onKeyDown={handleKeyDown}
                        autoFocus
                    />
                ) : (
                    <span>{module.name}</span>
                )}
                <ModuleControlButtons
                    moduleId={module._id}
                    deleteModule={deleteModule}
                    editModule={editModule}
                />
            </div>
            {children && <ul className="m-0 list-none p-0">{children}</ul>}
        </div>
    );
}