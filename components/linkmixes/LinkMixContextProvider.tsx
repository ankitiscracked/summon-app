import _ from "lodash";
import { useState } from "react";
import { createPortal } from "react-dom";
import { LinkMixContext } from "../../utils/appUtils";
import LinkMixActionBar from "./LinkMixActionsBar";

export default function LinkMixContextProvider({ mixId, children }) {
  const [selectedLinkIds, setSelectedLinkIds] = useState<string[]>([]);

  const isLinkSelected = (linkId: string) =>
    Boolean(selectedLinkIds.find((id) => id === linkId));

  return (
    <LinkMixContext.Provider
      value={{
        mixId: mixId,
        selectedLinkIds: selectedLinkIds,
        setSelectedLinkIds: setSelectedLinkIds,
        isLinkSelected: isLinkSelected,
      }}
    >
      {children}

      {!_.isEmpty(selectedLinkIds) && (
        <>{createPortal(<LinkMixActionBar />, document.body)}</>
      )}
    </LinkMixContext.Provider>
  );
}
