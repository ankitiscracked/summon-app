import { Link2Icon } from "@radix-ui/react-icons";
import axios from "axios";
import { useState } from "react";
import { SUMMON_API_BASE } from "../../utils/constants";
import { LinkMix } from "../../utils/types/linkTypes";
import { useAuth } from "../../utils/useAuth";
import { useQueryClient } from "react-query";

export default function LinkMixPublishContainer({ mix }: { mix: LinkMix }) {
  const { currentUser: user } = useAuth();
  const qc = useQueryClient();
  const [isPublishing, setIsPublishing] = useState(false);

  async function publishMix(publish: boolean) {
    setIsPublishing(true);
    try {
      await axios.put(
        `${SUMMON_API_BASE}/linkmixes/${mix.id}/${
          publish ? "publish" : "unpublish"
        }`,
        {},
        { headers: { idToken: await user.getIdToken() } }
      );

      qc.invalidateQueries(["linkmix", mix.id]);
    } catch (error) {
      console.log(error);
    } finally {
      setIsPublishing(false);
    }
  }

  return (
    <div className="w-full px-4">
      <div className="flex flex-col justify-center gap-4">
        <div className="flex items-center justify-between">
          <button
            disabled={isPublishing}
            onClick={() =>
              mix.published ? publishMix(false) : publishMix(true)
            }
            className="max-w-fit rounded-md border bg-orange-50 px-2 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
          >
            {isPublishing
              ? mix.published
                ? "Unpublishing..."
                : "Publishing..."
              : mix.published
              ? "Unpublish"
              : "Publish"}
          </button>
          {mix.published && (
            <a
              href={`${window.location.origin}/public/linkmixes/${mix.publishedUuid}`}
              target="_blank"
              rel="noreferrer"
            >
              <Link2Icon className="h-6 w-6" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
