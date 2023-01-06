import SessionCard from "./SessionCard";
import SessionInfo from "./SessionInfo";

export default function SessionsPanel() {
  const auth = useAuth;
  //todo: get the firebase idToken here and send with the request

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery("recentData", async () => {
    const response = await axios.get(`${url}/home/sessions`);
    return response.data;
  });

  if (isLoading) {
    <LoadingMessage message="Summoning sessions..." />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  return (
    <>
      <div className="flex flex-col">
        <p className="text-lg font-bold text-gray-700">Your top sessions</p>
        <div className="flex justify-between space-x-8 p-4">
          {data.top.map((session) => (
            <SessionCard session={session} />
          ))}
        </div>
        <SessionInfo
          sessions={data.todayAndYesterday}
          heading="Today & Yesterday"
        />
        <SessionInfo sessions={data.pastWeek} heading="Earlier this week" />
        <SessionInfo sessions={data.pastMonth} heading="Earlier this month" />
      </div>
    </>
  );
}
