import LoadingSpinner from "./LoadingSpinner";

export default function LoadingMessage({ itemTitle }) {
  return (
    <div className="bg flex h-[600px] items-center justify-center ">
      <div className=" flex items-center space-x-2 rounded-lg bg-blue-50">
        <p className="p-2 text-lg text-blue-700">
          Summoning the <span className="font-semibold">{itemTitle}</span>{" "}
          items.
        </p>
        <LoadingSpinner display={true} />
      </div>
    </div>
  );
}
