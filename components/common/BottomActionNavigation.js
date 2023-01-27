import LinkBundleDialog from "../links/LinkBundleDialog";
import ListDropdownMenu from "../links/ListDropDownMenu";

export default function BottomActionNavigation({ linkIds }) {
  function createLinkBundle(linksIds) {}

  return (
    <div className="fixed inset-x-0 bottom-0 mx-auto mb-4 flex h-16 w-1/2 rounded-md border bg-white p-4 opacity-100 shadow-lg shadow-gray-400">
      <p className="font-semibold text-slate-600">
        {linkIds.length} links selected
      </p>
      <div className="ml-auto flex items-center space-x-2">
        <button className=" rounded-md border p-2 font-semibold text-slate-600">
          Share
        </button>
        <LinkBundleDialog linkIds={linkIds} />
        <button className=" rounded-md border p-2 font-semibold text-slate-600">
          Delete
        </button>
        <div className="flex items-center">
          <ListDropdownMenu></ListDropdownMenu>
        </div>
      </div>
    </div>
  );
}
