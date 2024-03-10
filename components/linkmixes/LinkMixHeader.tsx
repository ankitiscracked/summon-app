import _ from "lodash";
import { useEffect, useState } from "react";
import { LinkMix } from "../../utils/types/linkTypes";
import ItemDescription from "../common/ItemDescription";
import ItemTitle from "../common/ItemTitle";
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
      <div className="flex flex-col pt-2 max-sm:hidden lg:mx-2 lg:w-[40%] lg:py-4">
        <div className="flex flex-1 flex-col">
          {isPublic ? (
            <span className="text-left font-bold text-amber-800 hover:rounded-md hover:bg-orange-100 lg:text-3xl">
              {mix.title}
            </span>
          ) : (
            <ItemTitle
              value={mix.title}
              itemType="LINKMIX"
              itemId={mix.id}
              className="px-2 text-left font-bold text-amber-800 hover:rounded-md hover:bg-orange-100 lg:text-3xl"
            />
          )}
          {isPublic ? (
            <span className="mt-4 text-left text-gray-500 hover:rounded-md hover:bg-orange-100">
              {mix.description}
            </span>
          ) : (
            <ItemDescription
              value={mix.description}
              itemType="LINKMIX"
              itemId={mix.id}
              className="mt-4 p-2 text-left text-gray-500 hover:rounded-md hover:bg-orange-100"
            />
          )}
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
          {isPublic ? (
            <span className="text-left font-bold text-amber-800 hover:rounded-md hover:bg-orange-100 lg:text-3xl">
              {mix.title}
            </span>
          ) : (
            <ItemTitle
              value={mix.title}
              itemType="LINKMIX"
              itemId={mix.id}
              className="mx-2 px-2 text-left font-bold text-amber-800 hover:rounded-md hover:bg-orange-100 lg:text-3xl"
            />
          )}
          {isPublic ? (
            <span className="mt-4 text-left text-gray-500 hover:rounded-md hover:bg-orange-100">
              {mix.description}
            </span>
          ) : (
            <ItemDescription
              value={mix.description}
              itemType="LINKMIX"
              itemId={mix.id}
              className="mx-2 mt-4 p-2 text-left text-gray-500 hover:rounded-md hover:bg-orange-100"
            />
          )}
        </div>
        {!isPublic && <LinkMixPublishContainer mix={mix} />}
      </div>
    </div>
  );
}
