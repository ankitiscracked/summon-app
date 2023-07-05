import { Dispatch, SetStateAction, useState } from "react";
import { createPortal } from "react-dom";
import { useBulkAddToInboxMutation } from "../../utils/renderUtils";
import { Link, LinkMix, Session } from "../../utils/types";
import SelectedItemsMenu from "./SelectedItemsMenu";
import LoadingSpinner from "../messages/LoadingSpinner";
import axios from "axios";
import { SUMMON_API_BASE } from "../../utils/constants";
import { useAuth } from "../../utils/useAuth";

function Actions({
  items,
  setSelectedItems,
}: {
  items: Array<Link | Session>;
  setSelectedItems: Dispatch<SetStateAction<Array<Link | Session>>>;
}) {
  const { bulkAddToInbox } = useBulkAddToInboxMutation();
  const [linkMixCreating, setLinkMixCreating] = useState(false);
  const {user} = useAuth();

  function createLinkMix() {
    setLinkMixCreating(true);
    const payload: LinkMix = {};
    try {
      await axios.post(`${SUMMON_API_BASE}/linkmixes`, payload, {headers: {idToekn: await user.getIdToken(true)}})
      alert('Link mix has been created')
setLinkMixCreating(false);
    } catch() {
      alert('Failed to create link mix')
       setLinkMixCreating(false);
    }
  }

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
        <button className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white">
          <span>
            {linkMixCreating ? "Creating Link Mix ..." : "Create Link Mix"}
          </span>
          {linkMixCreating && <LoadingSpinner display={true} />}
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
