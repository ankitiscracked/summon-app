import _ from "lodash";
import { useEffect, useState } from "react";
import { LinkMix } from "../../utils/types/linkTypes";
import SummonImage from "../common/SummonImage";
import LinkMixPublishContainer from "./LinkMixPublishContainer";

export default function LinkMixHeader({
  mix,
  isPublic,
}: {
  mix: LinkMix;
  isPublic: boolean;
}) {
  const [headerImageUrl, setHeaderImageUrl] = useState<string>();

  useEffect(() => {
    if (mix) {
      const linksWithImage = mix.links.filter(
        (link) => !_.isEmpty(link?.metadata?.image)
      );
      const coverImageUrl = _.sample(linksWithImage)?.metadata?.image;
      setHeaderImageUrl(coverImageUrl);
    }
  }, [mix]);

  return (
    <div className="flex justify-between rounded-lg border border-amber-600 bg-amber-50 shadow-sm max-sm:flex-col lg:w-3/4">
      <div className="flex flex-col px-4 pt-2 max-sm:hidden lg:w-[40%] lg:p-4">
        <div className="flex-1">
          <p className="text-lg font-bold text-amber-800 lg:text-3xl">
            {mix.title}
          </p>
          <p className="mt-4 text-gray-500">{mix.description}</p>
        </div>
        {!isPublic && <LinkMixPublishContainer mix={mix} />}
      </div>
      <div className="lg:w-[60%]">
        <SummonImage
          imageUrl={headerImageUrl}
          aspectRatio={16 / 9}
          rounded="rounded-r-md"
        />
      </div>
      <div className="flex flex-col p-4 px-4 pt-2 max-sm:gap-4 lg:hidden">
        <div className="flex-1">
          <span className="block font-bold text-amber-800 lg:text-3xl">
            {mix.title}
          </span>
          <span className="block text-xs text-gray-500 lg:mt-4 lg:text-sm">
            {mix.description}
          </span>
        </div>
        {!isPublic && <LinkMixPublishContainer mix={mix} />}
      </div>
    </div>
  );
}
