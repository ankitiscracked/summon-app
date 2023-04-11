import { getTagColors } from "../../utils/constants";

function Amount({ timeScale, amount }: { timeScale: string; amount: string }) {
  const colors = getTagColors();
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

function WeekAndMonth({ item, weekAmount, monthAmout }) {
  return (
    <div className="rounded-md bg-white px-4 py-2">
      <p className="text-sm font-semibold text-gray-700">
        Time that you reclaimed curating {item}
      </p>
      <div className="mt-4 flex space-x-2">
        <Amount timeScale="week" amount={weekAmount} />
        <Amount timeScale="month" amount={monthAmout} />
      </div>
    </div>
  );
}

export default function TimeSaved() {
  return (
    <div className="flex flex-col space-y-4 rounded-md bg-gray-50 p-4 font-sans">
      <WeekAndMonth item="links" weekAmount="9 hours" monthAmout="27 hours" />
      <WeekAndMonth
        item="sessions"
        weekAmount="2 hours"
        monthAmout="17 hours"
      />
    </div>
  );
}
