import { useEffect, useState } from "react";
import { getMockNotes } from "../data/mockData";
import NoteInfo from "./NoteInfo";

export default function NotesPanel() {
  const [mockNotes, setMockNotes] = useState();

  useEffect(() => {
    setMockNotes(getMockNotes());
  }, []);

  return (
    <>
      {mockNotes && (
        <div className="flex flex-col">
          <NoteInfo
            notes={mockNotes.todayAndYesterday}
            heading="Today & Yesterday"
          />
          <NoteInfo notes={mockNotes.pastWeek} heading="Earlier this week" />
          <NoteInfo notes={mockNotes.pastMonth} heading="Earlier this month" />
        </div>
      )}
    </>
  );
}
