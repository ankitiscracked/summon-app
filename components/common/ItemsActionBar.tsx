import { createPortal } from "react-dom";

function Actions() {
  return (
    <div className="fixed inset-x-0 bottom-0 mx-auto mb-4 flex h-16 w-1/2 rounded-md border bg-white p-4 opacity-100 shadow-lg shadow-gray-400">
      <p className="font-semibold text-slate-600">2 items selected</p>
      <div className="ml-auto flex items-center space-x-2">
        <button className=" rounded-md border p-2 font-semibold text-slate-600">
          Share
        </button>
        <button className=" rounded-md border p-2 font-semibold text-slate-600">
          Delete
        </button>
        <div className="flex items-center"></div>
      </div>
    </div>
  );
}

export default function ItemsActionBar() {
  return <>{createPortal(Actions, document.body)}</>;
}
