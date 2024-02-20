import _ from "lodash";
import { ReactElement, useState } from "react";
import { createPortal } from "react-dom";
import { LinkActionsContext } from "../../utils/appUtils";
import LinkActionsBar from "../common/LinkActionsBar";

export default function LinkActionsContextProvider({
  children,
}: {
  children: ReactElement;
}) {
  const [selectedLinkIds, setSelectedLinkIds] = useState<string[]>([]);

  const isItemSelected = (linkId: string) =>
    Boolean(selectedLinkIds.find((id) => id === linkId));

  return (
    <LinkActionsContext.Provider
      value={{
        selectedLinkIds: selectedLinkIds,
        setSelectedLinkIds: setSelectedLinkIds,
        isLinkSelected: isItemSelected,
      }}
    >
      {children}

      {!_.isEmpty(selectedLinkIds) && (
        <>{createPortal(<LinkActionsBar />, document.body)}</>
      )}
    </LinkActionsContext.Provider>
  );
}
