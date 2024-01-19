import * as Avatar from "@radix-ui/react-avatar";

export default function Favicon({ link }) {
  const faviconUrl = `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&FallbackComponent_opts=TYPE,SIZE,URL&url=${link.url}&size=96`;
  return (
    <Avatar.Root className="h-4 w-4">
      {link.metadata?.logo ? (
        <Avatar.Image src={link.metadata?.logo} />
      ) : (
        <Avatar.Image src={faviconUrl} />
      )}
    </Avatar.Root>
  );
}
