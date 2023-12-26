import * as Switch from "@radix-ui/react-switch";
import axios from "axios";
import _ from "lodash";
import { useRouter } from "next/router";
import { useContext, useEffect, useState } from "react";
import { useMutation, useQueryClient } from "react-query";
import Layout from "../../components/Layout";
import SummonImage from "../../components/common/SummonImage";
import SummonSplashScreen from "../../components/common/SummonSplashScreen";
import LoadingMessage from "../../components/messages/LoadingMessage";
import GridItem from "../../components/search/GridItem";
import { SUMMON_API_BASE } from "../../utils/constants";
import { UserPreferenceContext, useApiQuery } from "../../utils/renderUtils";
import { LinkMix } from "../../utils/types/linkTypes";
import { useAuth } from "../../utils/useAuth";
import LinkMixContextProvider from "../../components/linkmixes/LinkMixContextProvider";

function Header({
  mixId,
  title,
  description,
  released,
  headerImageUrl,
}: {
  mixId: string;
  title: string;
  description: string;
  released: boolean;
  headerImageUrl: string;
}) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const toggleReleaseMutation = useMutation({
    mutationFn: async (state: boolean) => {
      axios.put(
        `${SUMMON_API_BASE}/linkMixes/${mixId}`,
        {
          released: state,
        },
        { headers: { idToken: await user.getIdToken(true) } }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["linkMix", mixId] });
    },
  });
  return (
    <div className="rounded-md border border-amber-600">
      <div className="flex w-full justify-between rounded-lg bg-amber-50 shadow-sm">
        <div className="flex w-[40%] flex-col p-4">
          <div className="flex-1">
            <p className="text-3xl font-bold text-amber-800">{title}</p>
            <p className="mt-4 text-gray-500">{description}</p>
          </div>
          <div className="flex space-x-4">
            <Switch.Root
              checked={released}
              onCheckedChange={(checked) => {
                toggleReleaseMutation.mutate(checked);
              }}
              className="bg-blackA9 shadow-blackA7 relative h-[25px] w-[42px] cursor-default rounded-full border border-amber-700 bg-amber-800 outline-none"
              id="airplane-mode"
            >
              <Switch.Thumb className="block h-[21px] w-[21px] translate-x-0.5 rounded-full bg-white shadow-[0_2px_2px] shadow-amber-800 transition-transform duration-100 will-change-transform data-[state=checked]:translate-x-[19px]" />
            </Switch.Root>
            <span className="text-amber-800">
              {toggleReleaseMutation.isLoading
                ? released
                  ? "Unpublishing..."
                  : "Publishing..."
                : released
                ? "Published"
                : "Publish"}
            </span>
          </div>
        </div>
        <div className="w-[60%]">
          <SummonImage imageUrl={headerImageUrl} aspectRatio={16 / 9} />
        </div>
      </div>
    </div>
  );
}

function SingleMixResult() {
  const router = useRouter();
  const mixId = router.query.mix as string;
  const userPreferences = useContext(UserPreferenceContext);

  const [headerImageUrl, setHeaderImageUrl] = useState<string>();

  const { data, error, isLoading } = useApiQuery<LinkMix>(
    ["linkMix", mixId],
    `/linkMixes/${mixId}`
  );

  useEffect(() => {
    if (data) {
      const randomLinkImageUrl = _.sample(data.links).metadata?.image;
      setHeaderImageUrl(randomLinkImageUrl);
    }
  }, [data]);

  if (isLoading) {
    return <LoadingMessage itemTitle="your link mix" />;
  }

  if (error) {
    return <div>error</div>;
  }

  return (
    <>
      {data && (
        <div className="flex flex-col items-center py-16">
          <div
            className={`${
              userPreferences && userPreferences.sidebarVisible
                ? "ml-[240px] px-[2rem]"
                : "ml-0 px-[8rem]"
            } `}
          >
            <Header
              mixId={mixId}
              title={data.title}
              description={data.description}
              released={data.released}
              headerImageUrl={headerImageUrl}
            />

            <div className="mt-12">
              <h3 className="text-xl font-bold text-amber-800">Links</h3>
              <div
                className={`mt-8 ${
                  userPreferences && userPreferences.sidebarVisible
                    ? "columns-[16rem]"
                    : "columns-[12rem]"
                } gap-8`}
              >
                {data.links?.map((link) => (
                  <div key={link.id} className="break-inside-avoid-column">
                    <GridItem item={link} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function SingleLinkMix() {
  const { user, loggedOut } = useAuth();
  const router = useRouter();

  if (loggedOut) router.push("/");

  return (
    <>
      {user ? (
        <Layout>
          <LinkMixContextProvider>
            <SingleMixResult />
          </LinkMixContextProvider>
        </Layout>
      ) : (
        <SummonSplashScreen />
      )}
    </>
  );
}
