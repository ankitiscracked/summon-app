import { useEffect } from "react";
import { LinkMixLink } from "../../utils/linkmixTypes";
import { Link } from "../../utils/types/linkTypes";

export default function RedditWidget({ link }: { link: Link | LinkMixLink }) {
  console.log("running in reddit widget");

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://embed.reddit.com/widgets.js";
    script.async = true;

    script.onload = () => {
      // Script loaded successfully
      console.log("External script loaded");
      // You can perform additional operations here if needed
    };

    script.onerror = () => {
      // Error handling if script fails to load
      console.error("Error loading external script");
    };

    document.body.appendChild(script);

    return () => {
      // Clean up function to remove the script when the component unmounts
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
