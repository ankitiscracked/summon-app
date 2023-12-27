import { useContext } from "react";
import { GRID_VIEW, SEARCH_RESULT_ITEM_VIEW } from "../../utils/constants";
import {
  CommonActionsContext,
  UserPreferenceContext,
} from "../../utils/renderUtils";
import { Link } from "../../utils/types/linkTypes";
import { Session } from "../../utils/types/sessionTypes";
import LinkItem from "../links/LinkItem";
import SessionItem from "../sessions/SessionItem";
import GridItem from "./GridItem";

export default function Results({
  results,
}: {
  results: Array<Link | Session>;
}) {
  const {
    setLinkForNotesAction,
    setEditedSessionAction,
    setSelectedItemsAction: setSelectedItemsActioin,
    setEditedLinkAction,
    functions,
  } = useContext(CommonActionsContext);
  const [isSelected] = functions;

  const userPreferences = useContext(UserPreferenceContext);

  return (
    <div>
      {userPreferences &&
      userPreferences[SEARCH_RESULT_ITEM_VIEW] === GRID_VIEW ? (
        <div
          className={`mt-8 
            ${
              userPreferences && userPreferences.sidebarVisible
                ? "columns-[16rem]"
                : "columns-[12rem]"
            }
          } gap-8`}
        >
          {results &&
            results.map((item) => (
              <>
                <div className="break-inside-avoid-column">
                  <GridItem item={item} key={item.id} />
                </div>
              </>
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
                  setSelectedItems={setSelectedItemsActioin}
                  isSelected={isSelected}
                  setEditedLink={setEditedLinkAction}
                  viewType={
                    userPreferences && userPreferences[SEARCH_RESULT_ITEM_VIEW]
                  }
                  setLinkForNotes={setLinkForNotesAction}
                />
              ) : (
                <SessionItem
                  session={item as Session}
                  padding={3}
                  key={item.id}
                  setSelectedItems={setSelectedItemsActioin}
                  isSelected={isSelected}
                  setEditedSession={setEditedSessionAction}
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
