import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { TrashIcon } from "@radix-ui/react-icons";
import { useDeleteCollection } from "../../utils/hooks";
import { ItemType } from "../../utils/types/commonTypes";
import LoadingSpinner from "../messages/LoadingSpinner";
import { ReactElement } from "react";

export default function DeleteItemAlert({
  itemId,
  itemType,
  queryKey,
  offsets,
  trigger,
}: {
  itemId: string;
  itemType: ItemType;
  queryKey: string | string[];
  offsets?: { bottom: string; right: string };
  trigger?: ReactElement;
}) {
  const { open, setOpen, isSubmitting, deleteCollection } = useDeleteCollection(
    itemId,
    itemType,
    queryKey
  );

  return (
    <AlertDialog.Root open={open} onOpenChange={setOpen}>
      <AlertDialog.Trigger asChild>
        {trigger ? (
          trigger
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
            }}
            className={`absolute ${
              offsets
                ? `${offsets.right} ${offsets.bottom}`
                : "right-2 bottom-2"
            } hidden group-hover:block`}
          >
            <TrashIcon className="h-4 w-4" />
          </button>
        )}
      </AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="fixed inset-0 bg-gray-900 opacity-60" />
        <AlertDialog.Content className="fixed top-[50%] left-[50%] max-h-[85vh] w-[90vw] max-w-[500px] translate-x-[-50%] translate-y-[-50%] rounded-md bg-orange-50 p-[30px] shadow-md focus:outline-none">
          <AlertDialog.Title className="font-semi m-0 text-[17px] text-amber-900">
            Just making sure someone dint put a gun to do this
          </AlertDialog.Title>
          <AlertDialog.Description className="mt-4 mb-5 text-[15px] leading-normal text-gray-500">
            This will permanently delete all items in this stream
          </AlertDialog.Description>
          <div className="flex justify-end gap-[25px]">
            <AlertDialog.Cancel asChild>
              <button className="focus:shadow-mauve7 inline-flex h-[35px] items-center justify-center rounded-[4px] bg-amber-50 px-[15px] font-medium leading-none text-amber-800 outline-none hover:bg-amber-100 focus:shadow-[0_0_0_2px]">
                Cancel
              </button>
            </AlertDialog.Cancel>
            <button
              disabled={isSubmitting}
              onClick={() => deleteCollection()}
              className="inline-flex h-[35px] items-center justify-center rounded-[4px] bg-red-100 px-[15px] font-medium leading-none text-red-600 outline-none hover:bg-red-50 focus:shadow-[0_0_0_2px]"
            >
              {isSubmitting ? (
                <LoadingSpinner display={true} />
              ) : (
                <span>Yes, delete</span>
              )}
            </button>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
