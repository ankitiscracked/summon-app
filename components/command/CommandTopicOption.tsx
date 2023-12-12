import { Combobox } from "@headlessui/react";
import { TargetIcon } from "@radix-ui/react-icons";
import { Topic } from "../../utils/types/commonTypes";

export default function CommandTopicOption({ topic }: { topic: Topic }) {
  return (
    <Combobox.Option value={topic} key={topic.id}>
      {({ active }) => (
        <div
          className={`rounded-md px-4 py-2 ${
            active ? "bg-gray-200" : "bg-white"
          }`}
        >
          <div className="flex items-center justify-between space-x-4">
            <TargetIcon className="h-4 w-4" />
            <div className="flex flex-1 items-center space-x-8">
              <p className="font-normal">{topic.title}</p>
            </div>
            <span className="rounded-sm bg-gray-50 py-1 px-2 text-[11px] text-gray-700">
              TOPIC
            </span>
          </div>
        </div>
      )}
    </Combobox.Option>
  );
}
