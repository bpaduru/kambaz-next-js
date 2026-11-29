"use client";
import { useEffect, useState } from "react";
import { FaTrash, FaPlusCircle, FaPencilAlt } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";
import * as client from "./client";

type Todo = {
    id: number;
    title: string;
    completed: boolean;
    editing?: boolean;
};

export default function WorkingWithRemoteArraysAsync() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const fetchTodos = async () => {
        setTodos(await client.fetchTodos());
    };

    const removeTodo = async (todo: Todo) => {
        setTodos(await client.removeTodo(todo));
    };

    const createNewTodo = async () => {
        setTodos(await client.createNewTodo());
    };

    const postNewTodo = async () => {
        const newTodo = await client.postNewTodo({
            title: "New Posted Todo",
            completed: false,
        });
        setTodos([...todos, newTodo]);
    };

    const deleteTodo = async (todo: Todo) => {
        try {
            await client.deleteTodo(todo);
            setTodos(todos.filter((t) => t.id !== todo.id));
            setErrorMessage(null);
        } catch (error: any) {
            setErrorMessage(error.response?.data?.message ?? "Unable to delete");
        }
    };

    const editTodo = (todo: Todo) => {
        setTodos(todos.map((t) => (t.id === todo.id ? { ...todo, editing: true } : t)));
    };

    const updateTodo = async (todo: Todo) => {
        try {
            await client.updateTodo(todo);
            setTodos(todos.map((t) => (t.id === todo.id ? todo : t)));
            setErrorMessage(null);
        } catch (error: any) {
            setErrorMessage(error.response?.data?.message ?? "Unable to update");
        }
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    return (
        <div id="wd-remote-arrays-async">
            <h3>Working with Arrays Asynchronously</h3>
            <h4>
                Todos
                <FaPlusCircle onClick={createNewTodo} id="wd-create-todo" className="ms-2 inline cursor-pointer text-green-600" />
                <FaPlusCircle onClick={postNewTodo} id="wd-post-todo" className="ms-2 inline cursor-pointer text-blue-600" />
            </h4>
            <ul className="m-0 max-w-lg list-none p-0">
                {todos.map((todo) => (
                    <li key={todo.id} className="mb-1 flex items-center gap-2 border-b border-gray-200 p-2">
                        <input
                            type="checkbox"
                            checked={todo.completed}
                            onChange={(e) => updateTodo({ ...todo, completed: e.target.checked })}
                        />
                        {todo.editing ? (
                            <input
                                className="flex-1 rounded border border-neutral-300 px-2 py-1"
                                defaultValue={todo.title}
                                autoFocus
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        updateTodo({ ...todo, title: (e.target as HTMLInputElement).value, editing: false });
                                    }
                                }}
                            />
                        ) : (
                            <span className={todo.completed ? "flex-1 line-through" : "flex-1"}>{todo.title}</span>
                        )}
                        <FaPencilAlt onClick={() => editTodo(todo)} className="cursor-pointer text-blue-600" />
                        <FaTrash onClick={() => removeTodo(todo)} id="wd-remove-todo" className="cursor-pointer text-red-600" />
                        <TiDelete onClick={() => deleteTodo(todo)} id="wd-delete-todo" className="cursor-pointer text-2xl text-red-600" />
                    </li>
                ))}
            </ul>
            {errorMessage && (
                <p id="wd-todo-error-message" className="rounded bg-red-100 px-3 py-2 text-red-800">
                    {errorMessage}
                </p>
            )}
        </div>
    );
}