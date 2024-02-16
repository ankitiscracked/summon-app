import { Link2Icon } from "@radix-ui/react-icons";
import axios from "axios";
import { useState } from "react";
import { SUMMON_API_BASE } from "../../utils/constants";
import { LinkMix } from "../../utils/types/linkTypes";
import { useAuth } from "../../utils/useAuth";

export default function LinkMixPublishContainer({ mix }: { mix: LinkMix }) {
  const { user } = useAuth();

  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedUuid, setPublishedUuid] = useState();

  async function publishMix(publish: boolean) {
    setIsPublishing(true);
    try {
      const response = await axios.put(
        `${SUMMON_API_BASE}/linkmixes/${mix.id}/${
          publish ? "publish" : "unpublish"
        }`,
        {},
        { headers: { idToken: await user.getIdToken() } }
      );

      publish
        ? setPublishedUuid(response.data.publishedUuid)
        : setPublishedUuid(null);
    } catch (error) {
      console.log(error);
    } finally {
      setIsPublishing(false);
    }
  }

  return (
    <div className="w-full">
      {publishedUuid || mix.published ? (
        <div className="flex flex-col justify-center gap-4">
          <div className="flex items-center justify-between">
            <button
              disabled={isPublishing}
              onClick={() => publishMix(false)}
              className="max-w-fit rounded-md border bg-orange-50 px-2 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
            >
              {isPublishing ? "Unpublishing..." : "Unpublish"}
            </button>
            <a
              href={`${window.location.origin}/public/linkmixes/${
                publishedUuid ?? mix.publishedUuid
              }`}
              target="_blank"
              rel="noreferrer"
            >
              <Link2Icon className="h-6 w-6" />
            </a>
          </div>
        </div>
      ) : (
        <button
          disabled={isPublishing}
          onClick={() => publishMix(true)}
          className="max-w-fit rounded-md border border-amber-700 bg-orange-50 px-2 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          {isPublishing ? "Publishing..." : "Publish"}
        </button>
      )}
    </div>
  );
}
