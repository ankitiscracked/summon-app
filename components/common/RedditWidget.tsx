import { useEffect } from "react";
import { LinkMixLink } from "../../utils/linkmixTypes";
import { Link } from "../../utils/types/linkTypes";

export default function RedditWidget({ link }: { link: Link | LinkMixLink }) {
  console.log("running in reddit widget");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://embed.reddit.com/widgets.js";
    script.async = true;

    script.onerror = () => {
      console.error("Error loading external script");
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div
      dangerouslySetInnerHTML={{
        __html: link.metadata?.iframe,
      }}
    ></div>
  );
}
