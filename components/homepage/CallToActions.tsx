export default function CAllToActions() {
  return (
    <div className="flex h-64 w-[360px] flex-col space-y-2 rounded-md bg-gray-100 p-4">
      <div className="rounded-md bg-white px-4 py-4">
        <div>
          <p className="font-bold text-gray-600">Import twitter bookmarks</p>
          <p className="text-xs font-medium">
            Bring all your twitter bookmarks to search them with a few clicks!
          </p>
          <button className="mt-4 rounded-md border px-4 py-1 text-sm text-gray-700 shadow-md">
            Connect Twitter
          </button>
        </div>
      </div>
    </div>
  );
}
