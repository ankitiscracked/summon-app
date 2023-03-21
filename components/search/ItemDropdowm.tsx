import { ChevronDownIcon } from "@radix-ui/react-icons";
import * as Select from "@radix-ui/react-select";

export default function ItemDropdown() {
  return (
    <Select.Root>
      <Select.Trigger className="inline-flex items-center space-x-2 rounded-2xl border border-gray-300 px-2 py-1 text-sm font-semibold text-gray-600 outline-none">
        <Select.Value placeholder="Links/Sessions" />
        <Select.SelectIcon>
          <ChevronDownIcon />
        </Select.SelectIcon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content className="overflow-hidden">
          <Select.Viewport>
            <Select.Item value="links">Only links</Select.Item>
            <Select.Item value="sessions">Only sessions</Select.Item>
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
