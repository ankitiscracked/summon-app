import { Dispatch, SetStateAction } from "react";
import { createPortal } from "react-dom";
import { useBulkAddToInboxMutation } from "../../utils/renderUtils";
import { InboxItem } from "../../utils/types";
import SelectedItemsMenu from "./SelectedItemsMenu";

function Actions({
  items,
  setSelectedItems,
}: {
  items: InboxItem[];
  setSelectedItems: Dispatch<SetStateAction<InboxItem[]>>;
}) {
  const { bulkRemoveFromInbox } = useBulkAddToInboxMutation();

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
            bulkRemoveFromInbox.mutate(items);
            setSelectedItems([]);
          }}
          className=" rounded-sm border px-2 py-1 text-sm font-semibold text-slate-600"
        >
          Remove from inbox
        </button>
        <button className=" rounded-sm border px-2 py-1 text-sm font-semibold text-slate-600">
          Add reminders
        </button>
        <SelectedItemsMenu />
      </div>
    </div>
  );
}

export default function InboxItemsActionBar({
  items,
  setSelectedItems,
}: {
  items: InboxItem[];
  setSelectedItems: Dispatch<SetStateAction<InboxItem[]>>;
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
