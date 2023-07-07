import { zodResolver } from "@hookform/resolvers/zod";
import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";
import { Dispatch, SetStateAction } from "react";
import { useForm } from "react-hook-form";
import { useLinkMixMutation } from "../../utils/renderUtils";
import {
  Link,
  LinkMix,
  LinkMixFormData,
  LinkMixFormSchema,
  LinkMixPayload,
} from "../../utils/types";
import LoadingSpinner from "../messages/LoadingSpinner";

function SubmitButton({ isSaving }: { isSaving: boolean }) {
  return (
    <div className="flex items-center space-x-2">
      <button
        disabled={isSaving}
        type="submit"
        className="max-w-max rounded-md border bg-amber-800
            py-1 px-4 text-white outline-none
        hover:bg-amber-900 focus:ring-1 focus:ring-slate-400 focus:ring-offset-2
        disabled:opacity-25"
      >
        Submit
      </button>
      {isSaving && <LoadingSpinner display={true} />}
    </div>
  );
}

export default function LinkMixDialog({
  links,
  linkMixDialogOpened,
  setLinkMixDialogOpened,
}: {
  links: Link[];
  linkMixDialogOpened: boolean;
  setLinkMixDialogOpened: Dispatch<SetStateAction<boolean>>;
}) {
  const { saveLinkMix, updateLinkMix } = useLinkMixMutation();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<LinkMixFormData>({
    defaultValues: {
      title: "",
      description: "",
    },
    resolver: zodResolver(LinkMixFormSchema),
  });

  const submitLinkMix = handleSubmit(async (data) => {
    const payload: LinkMixPayload = {
      title: data.title,
      description: data.description,
      linkIds: links.map((link) => link.id),
      released: false,
    };
    saveLinkMix.mutate(payload);
  });

  console.log(errors);

  return (
    <Dialog.Root open={linkMixDialogOpened}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-50"></Dialog.Overlay>
        <Dialog.Content
          className="fixed top-[50%] left-[50%] w-[90vw] max-w-[450px] translate-x-[-50%] translate-y-[-50%] rounded-md bg-orange-50 p-6 
          font-sans focus:outline-none"
        >
          <div className="flex flex-col">
            <div className="flex flex-row justify-between">
              <Dialog.Title className="text-lg font-bold text-amber-800">
                Create a Link Mix
              </Dialog.Title>
              <Dialog.Close>
                <button
                  className="inline-flex h-[25px] w-[25px] appearance-none items-center justify-center rounded-full text-amber-800
                  hover:bg-orange-200 focus:shadow-gray-200 focus:outline-none"
                  aria-label="Close"
                  onClick={() => setLinkMixDialogOpened(false)}
                >
                  <Cross2Icon />
                </button>
              </Dialog.Close>
            </div>
          </div>

          <form
            onSubmit={submitLinkMix}
            className="mt-4 flex flex-col space-y-4"
          >
            <input
              type="text"
              placeholder="Gimme a title"
              {...register("title")}
              className="rounded-md border border-orange-300 bg-amber-50 p-2 text-sm text-amber-800 outline-amber-600"
              value={watch("title")}
            />
            {errors.title && (
              <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
                {errors.title.message}
              </p>
            )}

            <input
              type="text"
              placeholder="Gimme a nice description"
              {...register("description")}
              className="rounded-md border border-orange-300 bg-amber-50 p-2 text-sm text-amber-800 outline-amber-600"
              value={watch("description")}
            />
            {errors.title && (
              <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
                {errors.description.message}
              </p>
            )}
            <div className="mt-4 flex items-center justify-between">
              <SubmitButton isSaving={saveLinkMix.isLoading} />
            </div>
          </form>

          <div className="mt-4">
            {saveLinkMix.isSuccess && (
              <p className="rounded-md bg-green-50 p-2 text-xs font-semibold text-green-700">
                Link mix has been created.
              </p>
            )}
            {saveLinkMix.isError && (
              <p className="rounded-md bg-red-50 p-2 text-xs font-semibold text-red-700">
                Link mix could not be updated due to an error.
              </p>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
