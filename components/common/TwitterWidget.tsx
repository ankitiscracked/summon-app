import { Timeline, Tweet } from "react-twitter-widgets";
import { LinkMixLink } from "../../utils/linkmixTypes";
import { Link } from "../../utils/types/linkTypes";
import _ from "lodash";

function hasOnlyOnePath(url: string) {
  const path = new URL(url).pathname;
  const pathParts = _.compact(path.split("/")); // Remove empty parts (e.g., trailing slashes)
  return pathParts.length === 1;
}

export default function TwitterWidget({ link }: { link: Link | LinkMixLink }) {
  const split = link.url.split("/");
  const tweetId = split[split.length - 1];

  if (_.includes(link.url, "status")) {
    return <Tweet tweetId={tweetId} options={{ hideConversation: true }} />;
  } else if (hasOnlyOnePath(link.url)) {
    const userName = _.last(_.split(link.url, "/"));
    return (
      <Timeline
        dataSource={{ sourceType: "profile", screenName: userName }}
        options={{ height: 400 }}
      />
    );
  }
}
