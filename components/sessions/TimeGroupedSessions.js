import { useContext } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import SessionItem from "./SessionItem";

export default function TimeGroupedSessions({ sessions, heading }) {
  return (
    <div>
      <p className="text-md font-semibold">{heading}</p>
      {sessions && (
        <div className="mt-4 flex flex-col divide-y">
          {sessions.map((session, index) => (
            <SessionItem session={session} itemPadding={3} key={index} />
          ))}
        </div>
      )}
    </div>
  );
}
