import FrequestWebsitesInfo from "./FrequentWebsitesInfo";
import LinkInfo from "./LinkInfo";
import TopLinksInfo from "./TopLinksInfo";

export default function LinksPanel() {
  const auth = useAuth;
  //todo: get the firebase idToken here and send with the request

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery("recentData", async () => {
    const response = await axios.get(`${url}/home/links`);
    return response.data;
  });

  if (isLoading) {
    <LoadingMessage message="Summoning links..." />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  return (
    <>
      <div className="flex flex-col">
        <div className="flex w-full space-x-4">
          <TopLinksInfo links={data.top} heading="Your top links" />
          <FrequestWebsitesInfo
            links={data.frequent}
            heading="Frequently visited websites"
          />
        </div>
        <LinkInfo links={data.todayAndYesterday} heading="Today & Yesterday" />
        <LinkInfo links={data.pastWeek} heading="Earlier this week" />
        <LinkInfo links={data.pastMonth} heading="Earlier this month" />
      </div>
    </>
  );
}
