import { FaCheckCircle, FaPencilAlt, FaTrash } from "react-icons/fa";
import { BsPlus } from "react-icons/bs";
import { IoEllipsisVertical } from "react-icons/io5";

export default function ModuleControlButtons({
                                                 moduleId,
                                                 deleteModule,
                                                 editModule,
                                             }: {
    moduleId: string;
    deleteModule: (moduleId: string) => void;
    editModule: (moduleId: string) => void;
}) {
    return (
        <div className="flex items-center gap-2">
            <button
                type="button"
                id={`wd-edit-module-${moduleId}`}
                onClick={() => editModule(moduleId)}
                className="inline-flex items-center gap-1 border-0 bg-transparent p-0 text-blue-600"
            >
                <FaPencilAlt /> Edit
            </button>
            <button
                type="button"
                id={`wd-delete-module-${moduleId}`}
                onClick={() => deleteModule(moduleId)}
                className="inline-flex items-center gap-1 border-0 bg-transparent p-0 text-red-600"
            >
                <FaTrash /> Delete
            </button>
            <FaCheckCircle className="text-green-600" />
            <BsPlus className="text-3xl" />
            <IoEllipsisVertical className="text-xl" />
        </div>
    );
}