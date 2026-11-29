"use client";
import { useEffect, useState } from "react";
import CourseCard from "./CourseCard";
import * as client from "../courses/client";
import { useAccountContext } from "../account/AccountContext";

type Course = {
    _id: string;
    name: string;
    number: string;
    startDate: string;
    endDate: string;
    department: string;
    credits: number;
    description: string;
    image: string;
};

const emptyCourse: Course = {
    _id: "0",
    name: "New Course",
    number: "New Number",
    startDate: "2023-09-10",
    endDate: "2023-12-15",
    department: "D123",
    credits: 4,
    description: "New Description",
    image: "/images/reactjs.jpg",
};

export default function Dashboard() {
    const [allCourses, setAllCourses] = useState<Course[]>([]);
    const [myCourses, setMyCourses] = useState<Course[]>([]);
    const [showAllCourses, setShowAllCourses] = useState(true);
    const [course, setCourse] = useState<Course>(emptyCourse);
    const { currentUser } = useAccountContext();

    const loadCourses = async () => {
        try {
            const all = await client.fetchAllCourses();
            setAllCourses(all);
            if (currentUser) {
                setMyCourses(await client.findMyCourses());
            }
        } catch {
            setAllCourses([]);
        }
    };

    useEffect(() => {
        loadCourses();
    }, [currentUser]);

    const visibleCourses = currentUser && !showAllCourses ? myCourses : allCourses;

    const addCourse = async () => {
        try {
            await client.createCourse(course);
            await loadCourses();
        } catch {
            /* not signed in, or server down */
        }
    };

    const updateCourse = async () => {
        await client.updateCourse(course);
        await loadCourses();
    };

    const deleteCourse = async (courseId: string) => {
        await client.deleteCourse(courseId);
        await loadCourses();
    };

    const isEnrolled = (courseId: string) => myCourses.some((c) => c._id === courseId);

    const toggleEnrollment = async (courseId: string) => {
        if (!currentUser) return;
        if (isEnrolled(courseId)) {
            await client.unenrollFromCourse(currentUser._id, courseId);
        } else {
            await client.enrollIntoCourse(currentUser._id, courseId);
        }
        await loadCourses();
    };

    return (
        <div id="wd-dashboard">
            <div className="flex items-center justify-between">
                <h1 id="wd-dashboard-title" className="text-white">Dashboard</h1>
                {currentUser && (
                    <button
                        type="button"
                        id="wd-enrollments-toggle"
                        className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
                        onClick={() => setShowAllCourses(!showAllCourses)}
                    >
                        Enrollments
                    </button>
                )}
            </div>
            <hr />
            <h5 className="flex flex-wrap items-center gap-2 text-white">
                New Course
                <button type="button" className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white" id="wd-add-new-course-click" onClick={addCourse}>
                    Add
                </button>
                <button type="button" className="rounded bg-yellow-400 px-3 py-1.5 text-sm font-medium" id="wd-update-course-click" onClick={updateCourse}>
                    Update
                </button>
            </h5>
            <input className="mb-2 mt-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5" value={course.name} onChange={(e) => setCourse({ ...course, name: e.target.value })} id="wd-course-name" />
            <textarea className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5" rows={3} value={course.description} onChange={(e) => setCourse({ ...course, description: e.target.value })} id="wd-course-description" />
            <input className="mb-2 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5" value={course.number} onChange={(e) => setCourse({ ...course, number: e.target.value })} id="wd-course-number" placeholder="Course number" />
            <input type="date" className="mb-3 block w-full max-w-xl rounded border border-neutral-300 px-3 py-1.5" value={course.startDate} onChange={(e) => setCourse({ ...course, startDate: e.target.value })} id="wd-course-start-date" />
            <hr />
            <h2 id="wd-dashboard-published" className="text-white">Published Courses ({visibleCourses.length})</h2>
            <hr />
            <div id="wd-dashboard-courses" className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {visibleCourses.map((c) => (
                    <div key={c._id} className="flex flex-col gap-2">
                        <CourseCard course={c} onEdit={() => setCourse(c)} onDelete={() => deleteCourse(c._id)} />
                        {currentUser && (
                            <button
                                type="button"
                                className={isEnrolled(c._id) ? "rounded bg-red-600 px-3 py-1 text-sm font-medium text-white" : "rounded bg-green-600 px-3 py-1 text-sm font-medium text-white"}
                                onClick={() => toggleEnrollment(c._id)}
                            >
                                {isEnrolled(c._id) ? "Unenroll" : "Enroll"}
                            </button>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}