import { HashtagIcon } from "@heroicons/react/24/solid";
import { Cross1Icon } from "@radix-ui/react-icons";
import { useFilter } from "../../utils/renderUtils";
import { Filter } from "../../utils/types/queryTypes";

export default function SearchFilter({
  filter,
  active = false,
}: {
  filter: Filter;
  active?: boolean;
}) {
  const [handleAddFilter, handleRemoveFilter] = useFilter(filter);

  return (
    <button
      className={`flex items-center space-x-1 rounded-2xl border ${
        active ? "bg-blue-50 text-blue-500" : "bg-white text-gray-700"
      } px-2 text-sm font-semibold  outline-none`}
      onClick={active ? handleRemoveFilter : handleAddFilter}
    >
      {filter.type === "Tag" && <HashtagIcon className="h-3 w-3" />}
      <p>{filter.value.title}</p>
      {active && <Cross1Icon className="h-3 w-3" />}
    </button>
  );
}
