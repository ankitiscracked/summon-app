export default function CommandBottomAction({ results, selected }) {
  function addItemsToInbox() {
    console.log("inbox button clicked...");
  }

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(
        selected.map((item) => item.url).join("\n\n")
      );
      alert("Links copied to the clipboard");
    } catch (error) {
      console.log(error);
    }
  }

  function postLinksAsTweet() {
    const text = selected.map((item) => item.url).join("\n");
    const url = `https://twitter.com/intent/tweet?text=${text}`;
    window.open(url, "_blank");
  }

  return (
    <div className="flex justify-center bg-slate-200">
      {selected && selected.length > 0 && (
        <div className="flex flex-row space-x-4 overflow-x-auto p-4">
          <button
            onClick={copyToClipboard}
            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm shadow-md 
          focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
          >
            Copy Links
          </button>
          <button
            onClick={addItemsToInbox}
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
            onClick={postLinksAsTweet}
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
