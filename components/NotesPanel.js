import NoteInfo from "./NoteInfo";

export default function NotesPanel() {
  const auth = useAuth;
  //todo: get the firebase idToken here and send with the request

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery("recentData", async () => {
    const response = await axios.get(`${url}/home/notes`);
    return response.data;
  });

  if (isLoading) {
    <LoadingMessage message="Summoning notes..." />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  return (
    <>
      <div className="flex flex-col">
        <NoteInfo notes={data.todayAndYesterday} heading="Today & Yesterday" />
        <NoteInfo notes={data.pastWeek} heading="Earlier this week" />
        <NoteInfo notes={data.pastMonth} heading="Earlier this month" />
      </div>
    </>
  );
}
