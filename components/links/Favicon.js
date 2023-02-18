import * as Avatar from "@radix-ui/react-avatar";

export default function Favicon({ linkUrl }) {
  const faviconUrl = `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${linkUrl}&size=96`;
  return (
    <Avatar.Root>
      <Avatar.Image src={faviconUrl} className="h-4 w-4" />
    </Avatar.Root>
  );
}
