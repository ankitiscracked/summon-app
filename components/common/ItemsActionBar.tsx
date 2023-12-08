import { Dispatch, SetStateAction, useState } from "react";
import { createPortal } from "react-dom";
import { useBulkAddToInboxMutation } from "../../utils/renderUtils";
import SelectedItemsMenu from "./SelectedItemsMenu";
import LinkMixDialog from "./LinkMixDialog";
import { Link } from "../../utils/types/linkTypes";
import { Session } from "../../utils/types/sessionTypes";

function Actions({
  items,
  setSelectedItems,
}: {
  items: Array<Link | Session>;
  setSelectedItems: Dispatch<SetStateAction<Array<Link | Session>>>;
}) {
  const { bulkAddToInbox } = useBulkAddToInboxMutation();
  const [linkMixDialogOpened, setLinkMixDialogOpened] = useState(false);

  return (
    <div
      className="fixed inset-x-0 bottom-0 mx-auto mb-4 flex w-[50%] items-center rounded-md 
    border border-gray-200 bg-orange-50 px-4 py-3 opacity-100 shadow-lg shadow-gray-400"
    >
      <p className="text-sm font-semibold text-amber-800">
        {items.length} items selected
      </p>
      <div className="ml-auto flex items-center space-x-4">
        <button
          onClick={() => {
            bulkAddToInbox.mutate(items);
            setSelectedItems([]);
          }}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Add to inbox
        </button>
        <button
          onClick={() => setLinkMixDialogOpened(true)}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Create Link Mix
        </button>
        <SelectedItemsMenu items={items} />

        <LinkMixDialog
          links={items as Link[]}
          linkMixDialogOpened={linkMixDialogOpened}
          setLinkMixDialogOpened={setLinkMixDialogOpened}
        />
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
