import { useState } from "react";
import { ItemType } from "../../utils/types/commonTypes";
import { useAuth } from "../../utils/useAuth";
import { SUMMON_API_BASE } from "../../utils/constants";
import axios from "axios";

export default function ItemTitle({
  value,
  itemType,
  itemId,
  className,
}: {
  value: string;
  itemType: ItemType;
  itemId: string;
  className?: string;
}) {
  const { currentUser } = useAuth();
  const [editing, setEditing] = useState<boolean>();
  const [newValue, setNewValue] = useState<string>();

  async function updateTitle() {
    try {
      if (newValue !== value) {
        await axios.put(
          `${SUMMON_API_BASE}/${
            itemType === "STREAM" ? "streams" : "linkmixes"
          }/${itemId}`,
          { title: newValue },
          { headers: { idToken: await currentUser.getIdToken() } }
        );
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      {editing ? (
        <input
          className="p-2 text-lg font-semibold text-amber-900 focus:outline-amber-900/25"
          onBlur={() => {
            setEditing(false);
            updateTitle();
          }}
          autoFocus={true}
          value={newValue}
          onChange={(e) => setNewValue(e.target.value)}
        />
      ) : (
        <>
          {newValue ? (
            <button
              onClick={() => {
                setEditing(true);
                setNewValue(value);
              }}
              className={
                className ??
                "text-left font-bold text-amber-800 hover:rounded-md hover:bg-orange-100 lg:text-3xl"
              }
            >
              {newValue}
            </button>
          ) : (
            <button
              onClick={() => {
                setEditing(true);
                setNewValue(value);
              }}
              className={
                className ??
                "text-left font-bold text-amber-800 hover:rounded-md hover:bg-orange-100 lg:text-3xl"
              }
            >
              {value}
            </button>
          )}
        </>
      )}
    </>
  );
}
