"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../client";

type Assignment = {
    _id: string;
    title: string;
    course: string;
    points: number;
    due: string;
    available: string;
    description: string;
};

const emptyAssignment: Assignment = {
    _id: "0",
    title: "New Assignment",
    course: "",
    points: 100,
    due: "2024-06-01",
    available: "2024-05-25",
    description: "New Description",
};

export default function AssignmentEditor() {
    const { cid, aid } = useParams();
    const courseId = String(cid);
    const assignmentId = String(aid);
    const router = useRouter();
    const isNew = assignmentId === "new";
    const [assignment, setAssignment] = useState<Assignment>({ ...emptyAssignment, course: courseId });

    useEffect(() => {
        if (isNew) return;
        const load = async () => {
            const list = await client.findAssignmentsForCourse(courseId);
            const found = list.find((a: Assignment) => a._id === assignmentId);
            if (found) setAssignment(found);
        };
        load();
    }, [courseId, assignmentId, isNew]);

    const save = async () => {
        if (isNew) {
            await client.createAssignmentForCourse(courseId, assignment);
        } else {
            await client.updateAssignment(assignment);
        }
        router.push(`/courses/${courseId}/assignments`);
    };

    return (
        <div id="wd-assignments-editor" className="max-w-2xl">
            <label htmlFor="wd-name" className="mb-1 block text-sm font-medium">Assignment Name</label>
            <input
                id="wd-name"
                value={assignment.title}
                onChange={(e) => setAssignment({ ...assignment, title: e.target.value })}
                className="mb-4 w-full rounded border border-gray-300 p-2"
            />
            <label className="mb-1 block text-sm font-medium">Description</label>
            <textarea
                id="wd-description"
                rows={5}
                value={assignment.description}
                onChange={(e) => setAssignment({ ...assignment, description: e.target.value })}
                className="mb-4 w-full rounded border border-gray-300 p-2"
            />
            <div className="mb-4 flex items-center gap-3">
                <label htmlFor="wd-points" className="text-sm font-medium">Points</label>
                <input
                    id="wd-points"
                    type="number"
                    value={assignment.points}
                    onChange={(e) => setAssignment({ ...assignment, points: Number(e.target.value) })}
                    className="w-24 rounded border border-gray-300 p-2"
                />
            </div>
            <div className="mb-4 flex items-center gap-3">
                <label htmlFor="wd-due-date" className="text-sm font-medium">Due</label>
                <input
                    id="wd-due-date"
                    type="date"
                    value={assignment.due}
                    onChange={(e) => setAssignment({ ...assignment, due: e.target.value })}
                    className="rounded border border-gray-300 p-2"
                />
            </div>
            <div className="mb-4 flex items-center gap-3">
                <label htmlFor="wd-available-from" className="text-sm font-medium">Available from</label>
                <input
                    id="wd-available-from"
                    type="date"
                    value={assignment.available}
                    onChange={(e) => setAssignment({ ...assignment, available: e.target.value })}
                    className="rounded border border-gray-300 p-2"
                />
            </div>
            <div className="flex gap-2">
                <button type="button" onClick={save} id="wd-save" className="rounded bg-red-700 px-4 py-2 text-sm text-white">
                    Save
                </button>
                <button
                    type="button"
                    onClick={() => router.push(`/courses/${courseId}/assignments`)}
                    id="wd-cancel"
                    className="rounded border border-gray-400 px-4 py-2 text-sm"
                >
                    Cancel
                </button>
            </div>
        </div>
    );
}