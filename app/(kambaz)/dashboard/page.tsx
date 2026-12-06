"use client";
import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import {
    emptyCourse,
    useCoursesStore,
    type Course,
} from "../store/coursesStore";
import { useAccountContext } from "../account/AccountContext";
import * as client from "../courses/client";

export default function Dashboard() {
    const courses = useCoursesStore((state) => state.courses);
    const setCourses = useCoursesStore((state) => state.setCourses);
    const [course, setCourse] = useState<Course>(emptyCourse);
    const [enrolledIds, setEnrolledIds] = useState<string[]>([]);
    const [myCourses, setMyCourses] = useState<Course[]>([]);
    const [showAll, setShowAll] = useState(false);
    const { currentUser } = useAccountContext();
    const isFaculty = currentUser?.role === "FACULTY";

    const reload = async () => {
        const all = await client.fetchAllCourses();
        setCourses(all);
        if (currentUser) {
            const mine = await client.findMyCourses();
            setMyCourses(mine);
            setEnrolledIds(mine.map((item: { _id: string }) => item._id));
        } else {
            setMyCourses([]);
            setEnrolledIds([]);
        }
    };

    useEffect(() => {
        reload();
    }, [currentUser]);

    const onAddCourse = async () => {
        await client.createCourse(course);
        await reload();
    };

    const onUpdateCourse = async () => {
        await client.updateCourse(course);
        await reload();
    };

    const onDeleteCourse = async (courseId: string) => {
        await client.deleteCourse(courseId);
        await reload();
    };

    const visibleCourses = !currentUser
        ? courses
        : showAll
            ? courses
            : myCourses;

    return (
        <div id="wd-dashboard">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 id="wd-dashboard-title">Dashboard</h1>
                {currentUser && (
                    <button
                        type="button"
                        id="wd-browse-all-toggle"
                        onClick={() => setShowAll(!showAll)}
                        className="rounded bg-neutral-700 px-3 py-1.5 text-sm font-medium text-white"
                    >
                        {showAll ? "Show My Courses" : "Browse All Courses"}
                    </button>
                )}
            </div>
            <hr />

            {isFaculty && (
                <>
                    <h5 className="flex flex-wrap items-center gap-2">
                        New Course
                        <button
                            type="button"
                            className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
                            id="wd-add-new-course-click"
                            onClick={onAddCourse}
                        >
                            Add
                        </button>
                        <button
                            type="button"
                            className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium"
                            id="wd-update-course-click"
                            onClick={onUpdateCourse}
                        >
                            Update
                        </button>
                    </h5>
                    <input
                        className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
                        value={course.name}
                        onChange={(e) => setCourse({ ...course, name: e.target.value })}
                        id="wd-course-name"
                    />
                    <textarea
                        className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
                        rows={3}
                        value={course.description}
                        onChange={(e) => setCourse({ ...course, description: e.target.value })}
                        id="wd-course-description"
                    />
                    <input
                        className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
                        value={course.number}
                        onChange={(e) => setCourse({ ...course, number: e.target.value })}
                        id="wd-course-number"
                        placeholder="Course number"
                    />
                    <input
                        type="date"
                        className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5"
                        value={course.startDate}
                        onChange={(e) => setCourse({ ...course, startDate: e.target.value })}
                        id="wd-course-start-date"
                    />
                    <hr />
                </>
            )}

            <h2 id="wd-dashboard-published">
                {showAll ? "All Courses" : "My Courses"} ({visibleCourses.length})
            </h2>
            <hr />

            {!currentUser && (
                <p className="text-sm text-neutral-600">Sign in to enroll in courses.</p>
            )}
            {currentUser && !showAll && !isFaculty && visibleCourses.length === 0 && (
                <p id="wd-no-courses-message" className="text-sm text-neutral-600">
                    You are not enrolled in any courses yet. Click Browse All Courses to find one.
                </p>
            )}

            <div
                id="wd-dashboard-courses"
                className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4"
            >
                {visibleCourses.map((c) => (
                    <CourseCard
                        key={c._id}
                        course={c}
                        enrolledIds={enrolledIds}
                        onChange={reload}
                        onEdit={isFaculty ? () => setCourse(c) : () => {}}
                        onDelete={isFaculty ? () => onDeleteCourse(c._id) : () => {}}
                        showEditDelete={isFaculty}
                    />
                ))}
            </div>
        </div>
    );
}