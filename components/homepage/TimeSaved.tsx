import _ from "lodash";
import { getTagColors } from "../../utils/constants";
import { useApiQuery } from "../../utils/renderUtils";
import { ItemType } from "../../utils/types/commonTypes";
import {
  ItemActionResult,
  ItemActionsQuery,
} from "../../utils/types/userActionTypes";

function Amount({
  timeScale,
  amount,
  errorMessage,
}: {
  timeScale?: string;
  amount?: string;
  errorMessage?: string;
}) {
  const colors = getTagColors();

  if (errorMessage) {
    return (
      <div
        className="flex-1 flex-col rounded-md border py-2"
        style={{ backgroundColor: colors.bg }}
      >
        <p
          className="flex justify-center text-xs font-medium text-gray-700"
          style={{ color: colors.fg }}
        >
          {errorMessage}
        </p>
      </div>
    );
  }
  return (
    <div
      className="flex-1 flex-col rounded-md border py-2"
      style={{ backgroundColor: colors.bg }}
    >
      <p
        className="flex justify-center text-xs font-medium text-gray-700"
        style={{ color: colors.fg }}
      >
        This {timeScale}
      </p>
      <p className="flex items-center justify-center space-x-2">
        <span
          className="font-serif text-2xl font-semibold text-gray-600"
          style={{ color: colors.fg }}
        >
          {amount.split(" ")[0]}
        </span>
        <span className="text-xs" style={{ color: colors.fg }}>
          {amount.split(" ")[1]}
        </span>
      </p>
    </div>
  );
}

function WeekAndMonth({ item }: { item: ItemType }) {
  const payload: ItemActionsQuery = {
    itemType: item,
    actionType: "OPENED",
    timeRanges: ["WEEK", "MONTH"],
  };
  const cacheKey = `${item.toLocaleLowerCase()}Actions`;
  const { error, data } = useApiQuery<ItemActionResult>(
    cacheKey,
    "/analytics/actions",
    { payload: payload },
    "GET"
  );

  if (error) {
    <div className="rounded-md bg-white px-4 py-2">
      <p className="text-sm font-semibold text-gray-700">
        Time that you reclaimed curating {item}
      </p>
      <div className="mt-4 flex space-x-2">
        <Amount errorMessage="Error loading data" />
        <Amount errorMessage="Error loading data" />
      </div>
    </div>;
  }

  return (
    <>
      {data && (
        <div className="rounded-md bg-white px-4 py-2">
          <p className="text-sm font-semibold text-gray-700">
            Time that you reclaimed curating {_.capitalize(item)}s
          </p>
          <div className="mt-4 flex space-x-2">
            <Amount timeScale="week" amount={data.WEEK} />
            <Amount timeScale="month" amount={data.MONTH} />
          </div>
        </div>
      )}
    </>
  );
}

export default function TimeSaved() {
  return (
    <div className="flex flex-col space-y-4 rounded-md bg-gray-50 p-4 font-sans">
      <WeekAndMonth item="LINK" />
      <WeekAndMonth item="SESSION" />
    </div>
  );
}
