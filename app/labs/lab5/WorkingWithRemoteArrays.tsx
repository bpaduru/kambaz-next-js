"use client";
import { useState } from "react";

export default function WorkingWithRemoteArrays() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const API = `${HTTP_SERVER}/lab5/todos`;
    const [todo, setTodo] = useState({ id: "1", title: "NodeJS Assignment", completed: "false", description: "Create a NodeJS server with ExpressJS" });

    return (
        <div id="wd-remote-arrays">
            <h3>Working with Arrays</h3>

            <h4>Retrieving Arrays</h4>
            <a id="wd-retrieve-todos" className="text-blue-700 underline" href={API}>
                Get Todos
            </a>

            <h4>Retrieving an Item from an Array by ID</h4>
            <div className="mb-2 flex gap-2">
                <input
                    id="wd-todo-id"
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={todo.id}
                    onChange={(e) => setTodo({ ...todo, id: e.target.value })}
                />
                <a id="wd-retrieve-todo-by-id" className="text-blue-700 underline" href={`${API}/${todo.id}`}>
                    Get Todo by ID
                </a>
            </div>

            <h4>Filtering Array Items</h4>
            <a id="wd-retrieve-completed-todos" className="text-blue-700 underline" href={`${API}?completed=true`}>
                Get Completed Todos
            </a>

            <h4>Creating new Items in an Array</h4>
            <a id="wd-create-todo" className="text-blue-700 underline" href={`${API}/create`}>
                Create Todo
            </a>

            <h4>Removing from an Array</h4>
            <a id="wd-remove-todo" className="text-blue-700 underline" href={`${API}/${todo.id}/delete`}>
                Remove Todo with ID = {todo.id}
            </a>

            <h4>Updating an Item in an Array</h4>
            <div className="mb-2 flex gap-2">
                <input
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={todo.title}
                    onChange={(e) => setTodo({ ...todo, title: e.target.value })}
                />
                <a id="wd-update-todo-title" className="text-blue-700 underline" href={`${API}/${todo.id}/title/${todo.title}`}>
                    Update Todo
                </a>
            </div>
            <div className="mb-2 flex gap-2">
                <input
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={todo.completed}
                    onChange={(e) => setTodo({ ...todo, completed: e.target.value })}
                />
                <a id="wd-update-todo-completed" className="text-blue-700 underline" href={`${API}/${todo.id}/completed/${todo.completed}`}>
                    Complete Todo ID = {todo.id}
                </a>
            </div>
            <div className="flex gap-2">
                <input
                    className="rounded border border-neutral-300 px-2 py-1"
                    value={todo.description}
                    onChange={(e) => setTodo({ ...todo, description: e.target.value })}
                />
                <a id="wd-update-todo-description" className="text-blue-700 underline" href={`${API}/${todo.id}/description/${todo.description}`}>
                    Describe Todo ID = {todo.id}
                </a>
            </div>
            <hr />
        </div>
    );
}