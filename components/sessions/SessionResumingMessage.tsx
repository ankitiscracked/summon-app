import LoadingSpinner from "../messages/LoadingSpinner";

export default function SessionResumingMessage() {
  return (
    <div
      className="fixed bottom-0 right-0 mb-4 mr-16 flex 
      justify-between space-x-4 rounded-md bg-blue-50 p-2 font-sans shadow-md"
    >
      <p className="font-semibold text-blue-700">Resuming session...</p>
      <LoadingSpinner display={true} />
    </div>
  );
}
