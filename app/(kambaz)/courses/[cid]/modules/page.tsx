"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import Lesson from "./Lesson";
import ModulesControls from "./ModulesControls";
import * as client from "../../client";

type CourseModule = {
    _id: string;
    name: string;
    description: string;
    course: string;
    lessons?: { _id: string; name: string }[];
    editing?: boolean;
};

export default function Modules() {
    const { cid } = useParams();
    const courseId = String(cid);
    const [modules, setModules] = useState<CourseModule[]>([]);
    const [moduleName, setModuleName] = useState("");

    const loadModules = async () => {
        setModules(await client.findModulesForCourse(courseId));
    };

    useEffect(() => {
        loadModules();
    }, [courseId]);

    const addModule = async () => {
        if (!moduleName.trim()) return;
        const created = await client.createModuleForCourse(courseId, { name: moduleName });
        setModules([...modules, created]);
        setModuleName("");
    };

    const removeModule = async (moduleId: string) => {
        await client.deleteModule(moduleId);
        setModules(modules.filter((m) => m._id !== moduleId));
    };

    const editModule = (moduleId: string) => {
        setModules(modules.map((m) => (m._id === moduleId ? { ...m, editing: true } : m)));
    };

    const updateModule = async (module: CourseModule) => {
        const saved = await client.updateModule(module);
        setModules(modules.map((m) => (m._id === module._id ? saved : m)));
    };

    return (
        <div>
            <ModulesControls moduleName={moduleName} setModuleName={setModuleName} addModule={addModule} />
            <ul id="wd-modules" className="m-0 list-none p-0">
                {modules.map((module) => (
                    <Module
                        key={module._id}
                        module={module}
                        deleteModule={removeModule}
                        editModule={editModule}
                        updateModule={updateModule}
                    >
                        {module.lessons?.map((lesson) => (
                            <Lesson key={lesson._id} title={lesson.name} />
                        ))}
                    </Module>
                ))}
            </ul>
        </div>
    );
}