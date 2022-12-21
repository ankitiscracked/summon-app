import { useEffect, useState } from "react";
import {
  getMockLinks,
  getMockNotes,
  getMockProjects,
  getMockSessions,
} from "../data/mockData";
import LinkInfo from "./LinkInfo";
import NoteInfo from "./NoteInfo";
import ProjectInfo from "./ProjectInfo";
import SessionInfo from "./SessionInfo";

export default function RecentsPanel() {
  const [recentLinks, setRecentLinks] = useState();
  const [recentSessions, setRecentSessions] = useState();
  const [recentProjects, setRecentProjects] = useState();
  const [recentNotes, setRecentNotes] = useState();

  useEffect(() => {
    setRecentLinks(getMockLinks().top);
    setRecentSessions(getMockSessions().top);
    setRecentProjects(getMockProjects().top);
    setRecentNotes(getMockNotes().todayAndYesterday);
  }, []);

  return (
    <>
      <div className="space-y-8">
        {recentLinks && <LinkInfo links={recentLinks} heading="Recent Links" />}
        {recentSessions && (
          <SessionInfo sessions={recentSessions} heading="Recent Sessions" />
        )}
        {recentProjects && (
          <ProjectInfo projects={recentProjects} heading="Recent Projects" />
        )}
        {recentNotes && <NoteInfo notes={recentNotes} heading="Recent Notes" />}
      </div>
    </>
  );
}
