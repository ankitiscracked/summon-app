import _ from "lodash";
import { useState } from "react";
import { SelectedStreamItem, StreamContext } from "../../utils/appUtils";
import StreamActionBar from "./StreamActionsBar";
import { createPortal } from "react-dom";

export default function StreamContextProvider({ children }) {
  const [selectedItems, setSelectedItems] = useState<SelectedStreamItem[]>([]);

  const isItemSelected = (itemId: string) =>
    Boolean(selectedItems.find((item) => item.id === itemId));

  return (
    <StreamContext.Provider
      value={{
        selectedItems: selectedItems,
        setSelectedItems: setSelectedItems,
        isItemSelected: isItemSelected,
      }}
    >
      {children}

      {!_.isEmpty(selectedItems) && (
        <>{createPortal(<StreamActionBar />, document.body)}</>
      )}
    </StreamContext.Provider>
  );
}
