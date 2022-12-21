import { useEffect, useState } from "react";
import { getMockProjects } from "../data/mockData";
import ProjectCard from "./ProjectCard";
import ProjectInfo from "./ProjectInfo";

export default function ProjectsPanel() {
  const [mockProjects, setMockProjects] = useState();

  useEffect(() => {
    setMockProjects(getMockProjects());
  }, []);

  return (
    <>
      {mockProjects && (
        <div className="space-y-16">
          <div>
            <p className="text-lg font-bold text-gray-700">Your top projects</p>
            <div className="flex">
              <div className="flex w-full justify-center space-x-8 p-4">
                {mockProjects.top.map((project) => (
                  <ProjectCard project={project} />
                ))}
              </div>
            </div>
          </div>
          <ProjectInfo projects={mockProjects.todayAndYesterday} />
          <ProjectInfo projects={mockProjects.pastWeek} />
          <ProjectInfo projects={mockProjects.pastMonth} />
        </div>
      )}
    </>
  );
}
