import { IsItemSelected, SelectItemsAction, Session } from "../../utils/types";
import SessionItem from "./SessionItem";

export default function TimeGroupedSessions({
  sessions,
  heading,
  setSelectedItems,
  isSelected,
}: {
  sessions: Session[];
  heading: string;
  setSelectedItems?: SelectItemsAction;
  isSelected: IsItemSelected;
}) {
  return (
    <div>
      <p className="text-md font-semibold">{heading}</p>
      {sessions && (
        <div className="mt-4 flex flex-col divide-y">
          {sessions.map((session) => (
            <SessionItem
              session={session}
              padding={3}
              key={session.id}
              setSelectedItems={setSelectedItems}
              isSelected={isSelected}
            />
          ))}
        </div>
      )}
    </div>
  );
}
