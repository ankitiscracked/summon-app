export default function BottomActionBar({ commandResults }) {
  return (
    <div className="flex justify-center bg-slate-200">
      {commandResults && commandResults.links?.length > 2 && (
        <div className="flex flex-row space-x-4 overflow-x-auto p-4">
          <button
            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm shadow-md 
          focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Copy Links
          </button>
          <button
            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm shadow-md 
          focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Send Links to Inbox
          </button>
          <button
            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm shadow-md 
          focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Create Link Bundle
          </button>
          <button
            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm shadow-md 
          focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Tweet links
          </button>
          <button
            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm shadow-md 
          focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Send links to slack
          </button>
        </div>
      )}
    </div>
  );
}
