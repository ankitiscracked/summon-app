import ProjectCard from "./ProjectCard";
import ProjectInfo from "./ProjectInfo";

export default function ProjectsPanel() {
  const auth = useAuth;
  //todo: get the firebase idToken here and send with the request

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery("recentData", async () => {
    const response = await axios.get(`${url}/home/projects`);
    return response.data;
  });

  if (isLoading) {
    <LoadingMessage message="Summoning projects..." />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  return (
    <>
      <div className="space-y-16">
        <p className="text-lg font-bold text-gray-700">Your top projects</p>
        <div className="flex">
          <div className="flex w-full justify-center space-x-8 p-4">
            {data.top.map((project) => (
              <ProjectCard project={project} />
            ))}
          </div>
        </div>
        <ProjectInfo projects={data.todayAndYesterday} />
        <ProjectInfo projects={data.pastWeek} />
        <ProjectInfo projects={data.pastMonth} />
      </div>
    </>
  );
}
