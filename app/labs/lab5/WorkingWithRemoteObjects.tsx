"use client";
import { useState } from "react";

export default function WorkingWithRemoteObjects() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const ASSIGNMENT_API_URL = `${HTTP_SERVER}/lab5/assignment`;
    const MODULE_API_URL = `${HTTP_SERVER}/lab5/module`;

    const [assignment, setAssignment] = useState({
        id: 1,
        title: "NodeJS Assignment",
        description: "Create a NodeJS server with ExpressJS",
        due: "2021-10-10",
        completed: false,
        score: 0,
    });

    const [module, setModule] = useState({
        id: "M101",
        name: "Introduction to Node.js",
        description: "Learn Express HTTP routes",
        course: "RS101",
    });

    return (
        <div id="wd-remote-objects">
            <h3>Working With Objects</h3>

            <h4>Retrieving Objects</h4>
            <a id="wd-retrieve-assignments" className="text-blue-700 underline" href={ASSIGNMENT_API_URL}>
                Get Assignment
            </a>

            <h4>Retrieving Properties</h4>
            <a id="wd-retrieve-assignment-title" className="text-blue-700 underline" href={`${ASSIGNMENT_API_URL}/title`}>
                Get Title
            </a>

            <h4>Modifying Properties</h4>
            <div className="mb-2 flex gap-2">
                <input
                    id="wd-assignment-title"
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={assignment.title}
                    onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
                />
                <a id="wd-update-assignment-title" className="text-blue-700 underline" href={`${ASSIGNMENT_API_URL}/title/${assignment.title}`}>
                    Update Title
                </a>
            </div>
            <div className="mb-2 flex gap-2 items-center">
                <input
                    id="wd-assignment-score"
                    type="number"
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={assignment.score}
                    onChange={(e) => setAssignment({ ...assignment, score: parseInt(e.target.value) || 0 })}
                />
                <a id="wd-update-assignment-score" className="text-blue-700 underline" href={`${ASSIGNMENT_API_URL}/score/${assignment.score}`}>
                    Update Score
                </a>
            </div>
            <div className="mb-2 flex gap-2 items-center">
                <input
                    id="wd-assignment-completed"
                    type="checkbox"
                    checked={assignment.completed}
                    onChange={(e) => setAssignment({ ...assignment, completed: e.target.checked })}
                />
                <a id="wd-update-assignment-completed" className="text-blue-700 underline" href={`${ASSIGNMENT_API_URL}/completed/${assignment.completed}`}>
                    Update Completed
                </a>
            </div>

            <h4>Module (On Your Own)</h4>
            <a id="wd-retrieve-module" className="me-3 text-blue-700 underline" href={MODULE_API_URL}>
                Get Module
            </a>
            <a id="wd-retrieve-module-name" className="text-blue-700 underline" href={`${MODULE_API_URL}/name`}>
                Get Module Name
            </a>
            <div className="mb-2 mt-2 flex gap-2">
                <input
                    id="wd-module-name"
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={module.name}
                    onChange={(e) => setModule({ ...module, name: e.target.value })}
                />
                <a id="wd-update-module-name" className="text-blue-700 underline" href={`${MODULE_API_URL}/name/${module.name}`}>
                    Update Module Name
                </a>
            </div>
            <div className="flex gap-2">
                <input
                    id="wd-module-description"
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={module.description}
                    onChange={(e) => setModule({ ...module, description: e.target.value })}
                />
                <a id="wd-update-module-description" className="text-blue-700 underline" href={`${MODULE_API_URL}/description/${module.description}`}>
                    Update Module Description
                </a>
            </div>
            <hr />
        </div>
    );
}