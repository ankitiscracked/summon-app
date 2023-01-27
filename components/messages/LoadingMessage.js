import LoadingSpinner from "./LoadingSpinner";

export default function LoadingMessage({ message }) {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="flex items-center space-x-4">
        <p className="text-xl font-semibold text-gray-700">{message}</p>
        <LoadingSpinner display={true} />
      </div>
    </div>
  );
}
