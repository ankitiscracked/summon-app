import { Dispatch, SetStateAction } from "react";
import { createPortal } from "react-dom";
import { useBulkAddToInboxMutation } from "../../utils/renderUtils";
import { Link, Session } from "../../utils/types";
import SelectedItemsMenu from "./SelectedItemsMenu";

function Actions({
  items,
  setSelectedItems,
}: {
  items: Array<Link | Session>;
  setSelectedItems: Dispatch<SetStateAction<Array<Link | Session>>>;
}) {
  const { bulkAddToInbox } = useBulkAddToInboxMutation();

  return (
    <div
      className="fixed inset-x-0 bottom-0 mx-auto mb-4 flex w-2/5 items-center rounded-md 
    border border-gray-200 bg-white p-2 opacity-100 shadow-lg shadow-gray-400"
    >
      <p className="text-sm font-semibold text-slate-600">
        {items.length} items selected
      </p>
      <div className="ml-auto flex items-center space-x-2">
        <button
          onClick={() => {
            bulkAddToInbox.mutate(items);
            setSelectedItems([]);
          }}
          className=" rounded-sm border px-2 py-1 text-sm font-semibold text-slate-600"
        >
          Add to inbox
        </button>
        <button className=" rounded-sm border px-2 py-1 text-sm font-semibold text-slate-600">
          Delete
        </button>
        <SelectedItemsMenu items={items} />
      </div>
    </div>
  );
}

export default function ItemsActionBar({
  items,
  setSelectedItems,
}: {
  items: Array<Link | Session>;
  setSelectedItems: Dispatch<SetStateAction<Array<Link | Session>>>;
}) {
  return (
    <>
      {createPortal(
        <Actions items={items} setSelectedItems={setSelectedItems} />,
        document.body
      )}
    </>
  );
}
