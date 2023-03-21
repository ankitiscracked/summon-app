import { Session } from "../../utils/types";
import SessionItem from "./SessionItem";

export default function TimeGroupedSessions({
  sessions,
  heading,
}: {
  sessions: Session[];
  heading: string;
}) {
  return (
    <div>
      <p className="text-md font-semibold">{heading}</p>
      {sessions && (
        <div className="mt-4 flex flex-col divide-y">
          {sessions.map((session) => (
            <SessionItem session={session} padding={3} key={session.id} />
          ))}
        </div>
      )}
    </div>
  );
}
