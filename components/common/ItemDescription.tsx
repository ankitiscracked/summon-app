import axios from "axios";
import { useState } from "react";
import { SUMMON_API_BASE } from "../../utils/constants";
import { ItemType } from "../../utils/types/commonTypes";
import { useAuth } from "../../utils/useAuth";

export default function ItemDescription({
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

  async function updateDescription() {
    try {
      if (newValue !== value) {
        await axios.put(
          `${SUMMON_API_BASE}/${
            itemType === "STREAM" ? "streams" : "linkmixes"
          }/${itemId}`,
          { description: newValue },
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
        <textarea
          className="focus:outline-0.5 mt-4 p-2 text-gray-600 focus:outline-gray-200"
          onBlur={() => {
            setEditing(false);
            updateDescription();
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
                "mt-4 text-left text-gray-500 hover:rounded-md hover:bg-orange-100"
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
                "mt-4 text-left text-gray-500 hover:rounded-md hover:bg-orange-100"
              }
            >
              {value ?? "Add a description"}
            </button>
          )}
        </>
      )}
    </>
  );
}
