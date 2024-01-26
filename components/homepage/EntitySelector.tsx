import { ChevronDownIcon } from "@radix-ui/react-icons";
import * as Select from "@radix-ui/react-select";
import _ from "lodash";
import { useRouter } from "next/router";

function SelectItem({ value, title }: { value: string; title: string }) {
  return (
    <Select.Item
      value={value}
      className="py-1 text-sm text-gray-800 data-[highlighted]:outline-none"
    >
      <Select.ItemText>{title}</Select.ItemText>
      <Select.ItemIndicator />
    </Select.Item>
  );
}

export default function EntitySelector({
  activeRoute,
}: {
  activeRoute: string;
}) {
  const tabs = ["links", "streams", "sessions", "inbox"];
  const router = useRouter();
  return (
    <Select.Root
      onValueChange={(value) => {
        if (value === "links") router.push("/links");
        if (value === "streams") router.push("/streams");
        if (value === "sessions") router.push("/sessions");
        if (value === "inbox") router.push("/inbox");
      }}
    >
      <Select.Trigger className="z-10 mt-2 flex items-center justify-between space-x-2 rounded-md bg-orange-50 px-2 py-1 focus:outline-none sm:hidden">
        <Select.Value asChild>
          <span className="text-sm text-gray-800">
            {_.capitalize(activeRoute)}
          </span>
        </Select.Value>
        <Select.Icon>
          <ChevronDownIcon />
        </Select.Icon>
      </Select.Trigger>

      <Select.Content
        className="z-10 rounded-md bg-orange-50 shadow-md"
        position="popper"
        sideOffset={2}
      >
        <Select.Viewport className="px-2 py-1">
          <div className="flex flex-col divide-y">
            {tabs
              .filter((tab) => tab !== activeRoute)
              .map((tab) => (
                <SelectItem key={tab} value={tab} title={_.capitalize(tab)} />
              ))}
          </div>
        </Select.Viewport>
      </Select.Content>
    </Select.Root>
  );
}
