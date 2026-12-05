"use client";
import { useState } from "react";

type Todo = { _id: string; title: string; completed: boolean };

export default function Lab6Todos() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const TODOS_API = `${HTTP_SERVER}/lab6/todos`;
    const [todos, setTodos] = useState<Todo[]>([]);
    const [title, setTitle] = useState("Learn Mongoose");

    const findAll = async () => {
        const response = await fetch(TODOS_API);
        setTodos(await response.json());
    };

    const findCompleted = async () => {
        const response = await fetch(`${TODOS_API}?completed=true`);
        setTodos(await response.json());
    };

    const createTodo = async () => {
        await fetch(TODOS_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, completed: false }),
        });
        await findAll();
    };

    const toggleTodo = async (todo: Todo) => {
        await fetch(`${TODOS_API}/${todo._id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ completed: !todo.completed }),
        });
        await findAll();
    };

    const deleteTodo = async (id: string) => {
        await fetch(`${TODOS_API}/${id}`, { method: "DELETE" });
        await findAll();
    };

    return (
        <div id="wd-lab6-todos">
            <h3>Lab 6 todos (Mongoose CRUD)</h3>
            <div className="mb-2 flex gap-2">
                <button type="button" onClick={findAll} id="wd-find-all-todos" className="rounded border border-neutral-300 px-3 py-1.5 text-sm">
                    Find all
                </button>
                <button type="button" onClick={findCompleted} id="wd-find-completed-todos" className="rounded border border-neutral-300 px-3 py-1.5 text-sm">
                    Find completed
                </button>
                <input
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <button type="button" onClick={createTodo} id="wd-create-todo" className="rounded bg-green-600 px-3 py-1.5 text-sm text-white">
                    Create
                </button>
            </div>
            <ul className="m-0 max-w-lg list-none p-0">
                {todos.map((todo) => (
                    <li key={todo._id} className="mb-1 flex items-center justify-between rounded border border-neutral-200 px-3 py-1">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo)} />
                            <span className={todo.completed ? "line-through" : undefined}>{todo.title}</span>
                        </label>
                        <button type="button" onClick={() => deleteTodo(todo._id)} className="rounded bg-red-600 px-2 py-0.5 text-sm text-white">
                            Delete
                        </button>
                    </li>
                ))}
            </ul>
            <hr />
        </div>
    );
}