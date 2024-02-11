import _ from "lodash";
import { ReactElement, useState } from "react";
import { createPortal } from "react-dom";
import { SelectedStreamItem, StreamContext } from "../../utils/appUtils";
import StreamActionBar from "./StreamActionsBar";

export default function StreamContextProvider({
  streamId,
  children,
}: {
  streamId: string;
  children: ReactElement;
}) {
  const [selectedItems, setSelectedItems] = useState<SelectedStreamItem[]>([]);

  const isItemSelected = (itemId: string) =>
    Boolean(selectedItems.find((item) => item.id === itemId));

  console.log(selectedItems);

  return (
    <StreamContext.Provider
      value={{
        streamId: streamId,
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
