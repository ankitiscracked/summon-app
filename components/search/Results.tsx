import { useContext } from "react";
import { GRID_VIEW, SEARCH_RESULT_ITEM_VIEW } from "../../utils/constants";
import {
  CommonActionsContext,
  UserPreferenceContext,
} from "../../utils/renderUtils";
import { Link, Session } from "../../utils/types";
import LinkItem from "../links/LinkItem";
import SessionItem from "../sessions/SessionItem";
import GridItem from "./GridItem";

export default function Results({
  results,
}: {
  results: Array<Link | Session>;
}) {
  const { dispatches, functions } = useContext(CommonActionsContext);
  const [setLinkForNotes, setEditedLink, setEditedSession, setSelectedItems] =
    dispatches;
  const [isSelected] = functions;

  const userPreferences = useContext(UserPreferenceContext);

  return (
    <div>
      {userPreferences &&
      userPreferences[SEARCH_RESULT_ITEM_VIEW] === GRID_VIEW ? (
        <div className="mt-8 grid grid-cols-4 gap-8 2xl:grid-cols-5">
          {results &&
            results.map((item) => (
              <GridItem
                item={item}
                key={item.id}
                setSelectedItems={setSelectedItems}
                isSelected={isSelected}
              />
            ))}
        </div>
      ) : (
        <div className="mt-8">
          {results &&
            results.map((item) =>
              item.itemType === "LINK" ? (
                <LinkItem
                  link={item as Link}
                  padding={3}
                  key={item.id}
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
                  setEditedLink={setEditedLink}
                  viewType={
                    userPreferences && userPreferences[SEARCH_RESULT_ITEM_VIEW]
                  }
                  setLinkForNotes={setLinkForNotes}
                />
              ) : (
                <SessionItem
                  session={item as Session}
                  padding={3}
                  key={item.id}
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
                  setEditedSession={setEditedSession}
                  viewType={
                    userPreferences && userPreferences[SEARCH_RESULT_ITEM_VIEW]
                  }
                />
              )
            )}
        </div>
      )}
    </div>
  );
}

//todos

// add links bundles functionality. link bunldles can have nested link bundles
// add annotation functionality
// add themes functionality
// themes can have a collection of annotated links. an annotation can link to another annotation.
// use the radix aspect ratio primitive to display images in variable aspect ratios when the image only filter is selected.
