import _ from "lodash";
import { useContext, useState } from "react";
import { createPortal } from "react-dom";
import {
  CommonActionsContext,
  useBulkAddToInboxMutation,
} from "../../utils/renderUtils";
import { Link } from "../../utils/types/linkTypes";
import { Session } from "../../utils/types/sessionTypes";
import LinkMixDialog from "./LinkMixDialog";
import SelectedItemsMenu from "./SelectedItemsMenu";
import StreamDialog from "../streams/StreamDialog";
import * as Dialog from "@radix-ui/react-dialog";
import { LINK } from "../../utils/constants";

function Actions({ items }: { items: Array<Link | Session> }) {
  const { bulkAddToInbox } = useBulkAddToInboxMutation();
  const [linkMixDialogOpened, setLinkMixDialogOpened] = useState(false);

  const { setSelectedItemsAction } = useContext(CommonActionsContext);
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
          hidden={_.isEmpty(items.filter((item) => item.itemType === "LINK"))}
          onClick={() => setLinkMixDialogOpened(true)}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Create Link Mix
        </button>

        <StreamDialog
          trigger={
            <Dialog.Trigger className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white">
              Add to stream
            </Dialog.Trigger>
          }
          selectedItems={items.map((item) => ({
            id: item.id,
            type: LINK,
          }))}
          context="LINKS_TAB"
        />

        {/* <button
          onClick={() => {
            bulkAddToInbox.mutate(items);
            setSelectedItemsAction([]);
          }}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Add to inbox
        </button> */}

        <button
          onClick={() => setLinkMixDialogOpened(true)}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Delete
        </button>

        <button
          onClick={() => setSelectedItemsAction([])}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Deselect all
        </button>

        <SelectedItemsMenu items={items} />

        <LinkMixDialog
          selectedLinkIds={items.map((item) => item.id)}
          context="LINKS_TAB"
        />
      </div>
    </div>
  );
}

export default function ItemsActionBar({
  items,
}: {
  items: Array<Link | Session>;
}) {
  return <>{createPortal(<Actions items={items} />, document.body)}</>;
}
