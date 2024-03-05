import { Combobox } from "@headlessui/react";
import { TargetIcon } from "@radix-ui/react-icons";
import { Topic } from "../../utils/types/commonTypes";

export default function CommandTopicOption({ topic }: { topic: Topic }) {
  return (
    <Combobox.Option value={topic} key={topic.id}>
      {({ active }) => (
        <div
          className={`rounded-md px-4 py-2 ${
            active ? "bg-orange-100" : "bg-white"
          }`}
        >
          <div className="flex items-center justify-between space-x-4">
            <TargetIcon className="h-4 w-4" />
            <div className="flex flex-1 items-center space-x-8">
              <p
                className={`font-sm ${
                  active ? "font-semibold text-amber-900" : ""
                }`}
              >
                {topic.title}
              </p>
            </div>
            <span className="rounded-sm border border-amber-900/25 bg-orange-50 px-2 text-[10px] font-semibold text-amber-900">
              TOPIC
            </span>
          </div>
        </div>
      )}
    </Combobox.Option>
  );
}
