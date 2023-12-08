import axios from "axios";
import { useContext, useState } from "react";
import { useQuery } from "react-query";
import Layout from "../components/Layout";
import LinkItem from "../components/links/LinkItem";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import { HOMEPAGE_ITEM_VIEW, SUMMON_API_BASE } from "../utils/constants";
import { UserPreferenceContext } from "../utils/renderUtils";
import { LinkOrSessionArray } from "../utils/types/commonTypes";
import { Link } from "../utils/types/linkTypes";
import { Session } from "../utils/types/sessionTypes";
import { useAuth } from "../utils/useAuth";

export default function CopiedLinks() {
  const { user } = useAuth();
  const [selectedItems, setSelectedItems] = useState<LinkOrSessionArray>([]);
  const userPreferences = useContext(UserPreferenceContext);

  const { isLoading, error, data } = useQuery(
    "copiedLinks",
    async () => {
      const response = await axios.get(`${SUMMON_API_BASE}/links/copied`, {
        headers: { idToken: await user.getIdToken(true) },
      });
      return response.data;
    },
    {
      enabled: !!user,
    }
  );

  const isSelected = (item: Link | Session) => {
    return Boolean(
      selectedItems.find((selectedItem) => selectedItem.id === item.id)
    );
  };

  if (isLoading) {
    return <LoadingMessage itemTitle="copied links" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="copied links" />;
  }

  return (
    <>
      {user && (
        <Layout>
          <div className="mt-8 p-8 font-sans xl:mx-72">
            <p className="text-gray text-xl font-bold">Copied Links</p>
            <div className="mt-8 flex flex-col space-y-4">
              {data &&
                data.map((copiedLinks, index) => (
                  <div key={index} className="flex flex-col space-y-2">
                    <p className="font-semibold text-gray-600">
                      {copiedLinks.timestamp}
                    </p>
                    {copiedLinks.links.map((link) => (
                      <LinkItem
                        key={link.id}
                        link={link}
                        padding={1}
                        setSelectedItems={setSelectedItems}
                        isSelected={isSelected}
                        viewType={
                          userPreferences && userPreferences[HOMEPAGE_ITEM_VIEW]
                        }
                      />
                    ))}
                  </div>
                ))}
            </div>
          </div>
        </Layout>
      )}
    </>
  );
}
