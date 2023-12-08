import { Dispatch, SetStateAction } from "react";
import { createPortal } from "react-dom";
import { useBulkAddToInboxMutation } from "../../utils/renderUtils";
import SelectedItemsMenu from "./SelectedItemsMenu";
import { InboxItem } from "../../utils/types/commonTypes";

function Actions({
  inboxItems,
  setSelectedItems,
}: {
  inboxItems: InboxItem[];
  setSelectedItems: Dispatch<SetStateAction<InboxItem[]>>;
}) {
  const { bulkRemoveFromInbox } = useBulkAddToInboxMutation();
  const items = inboxItems.map((inboxItem) => inboxItem.item);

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
            bulkRemoveFromInbox.mutate(inboxItems);
            setSelectedItems([]);
          }}
          className=" rounded-sm border px-2 py-1 text-sm font-semibold text-slate-600"
        >
          Remove from inbox
        </button>
        <button className=" rounded-sm border px-2 py-1 text-sm font-semibold text-slate-600">
          Add reminders
        </button>
        <SelectedItemsMenu items={items} />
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
        <Actions inboxItems={items} setSelectedItems={setSelectedItems} />,
        document.body
      )}
    </>
  );
}
