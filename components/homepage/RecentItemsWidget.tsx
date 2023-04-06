import React from "react";
import { ItemsArray, RecentItemsData } from "../../utils/types";

export default function RecentItemsWidget({
  items,
  render,
  itemTitle,
}: {
  items: RecentItemsData;
  render: (items: ItemsArray) => React.ReactNode;
  itemTitle: string;
}) {
  return (
    <div>
      <p className="text-base font-bold text-gray-700">{itemTitle}</p>
      <div className="mt-6 flex flex-col divide-y">
        {items.data && items.data.length > 0 ? (
          render(items.data)
        ) : (
          <>
            {items.errorMessage ? (
              <div className="flex h-48 items-center justify-center">
                <p className="flex-none rounded-md bg-red-50 p-2 text-sm text-red-700">
                  Error occured while fetching {itemTitle.toLowerCase()}.
                </p>
              </div>
            ) : (
              <div className="flex h-48 items-center justify-center">
                <p className="flex-none rounded-md bg-green-50 p-2 text-sm text-green-700">
                  Aah! You don&apost have any{" "}
                  {itemTitle.split(" ")[1].toLowerCase()} yet 🌱.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
