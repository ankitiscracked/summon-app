import { TwitterTweetEmbed } from "react-twitter-embed";
import { LinkMixLink } from "../../utils/linkmixTypes";
import { Link } from "../../utils/types/linkTypes";

export default function TwitterItem({ link }: { link: Link | LinkMixLink }) {
  const split = link.url.split("/");
  const tweetId = split[split.length - 1];
  return (
    <TwitterTweetEmbed tweetId={tweetId} options={{ hideConversation: true }} />
  );
}
