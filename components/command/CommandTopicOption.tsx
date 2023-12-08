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
          <div className="flex items-center space-x-2">
            <TargetIcon className="h-4 w-4" />
            <p className="font-normal">{topic.title}</p>
          </div>
        </div>
      )}
    </Combobox.Option>
  );
}
