import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { useFilter } from "../../utils/renderUtils";
import { Filter } from "../../utils/types/queryTypes";

function FilterItem({ filter }: { filter: Filter }) {
  const [handleAddFilter] = useFilter(filter);
  return (
    <button className="flex w-full items-start rounded-md hover:bg-slate-200">
      <DropdownMenu.Item
        onSelect={handleAddFilter}
        className="py-1 px-3 text-sm outline-none"
      >
        <button>{filter.value.title}</button>
      </DropdownMenu.Item>
    </button>
  );
}

export default function RelatedFilters({
  filters,
  placeholder,
}: {
  filters: Filter[];
  placeholder: string;
}) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="flex items-center space-x-2 rounded-2xl border bg-white px-2">
        <p className="text-sm font-semibold text-gray-700">{placeholder}</p>
        <ChevronDownIcon aria-label="Link actions"></ChevronDownIcon>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content className="flex flex-col rounded-md bg-white p-1 opacity-100 shadow-lg shadow-gray-300">
          {filters &&
            filters.map((f, index) => <FilterItem filter={f} key={index} />)}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
