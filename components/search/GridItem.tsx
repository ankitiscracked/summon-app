import { TwitterTweetEmbed } from "react-twitter-embed";
import { Link, Session } from "../../utils/types";

export default function GridItem({ item }: { item: Link | Session }) {
  if (item.itemType === "LINK") {
    const link = item as Link;
    if (link.url.includes("twitter")) {
      const split = link.url.split("/");
      const tweetId = split[split.length - 1];
      return (
        <TwitterTweetEmbed
          tweetId={tweetId}
          options={{ hideConversation: true }}
        />
      );
    } else
      return (
        <a
          href={link.url}
          target="_blank"
          rel="noreferrer"
          className="max-h-min"
        >
          <img
            src={link.metadata?.image}
            alt="Link image"
            className="rounded-t-lg"
          />
          <div className="mb-8 rounded-b-lg border p-2">
            <p className="text-base">{link.title}</p>
            {/* <p className="text-sm text-gray-400">
                    {link.metadata?.description}
                  </p> */}
          </div>
        </a>
      );
  }
}
