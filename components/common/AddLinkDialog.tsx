import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";

import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { useQueryClient } from "react-query";
import AsyncCreatableSelect from "react-select/async-creatable";
import { getAllTags, getAllTopics, getLinkPayload } from "../../utils/apiUtils";
import { useLinkMutation } from "../../utils/renderUtils";
import { LinkFormData, LinkFormSchema } from "../../utils/types";
import { useAuth } from "../../utils/useAuth";
import LoadingSpinner from "../messages/LoadingSpinner";
import { useEffect } from "react";

function SubmitButton({
  success,
  isSaving,
}: {
  success: boolean;
  isSaving: boolean;
}) {
  return (
    <div className="mt-4 flex items-center space-x-2">
      <button
        disabled={!!success}
        type="submit"
        className="w-20 rounded-md border bg-slate-600
          py-1 px-4 text-white outline-none
      hover:bg-slate-700 focus:ring-1 focus:ring-slate-400 focus:ring-offset-2
      disabled:opacity-25"
      >
        Save
      </button>
      {isSaving && <LoadingSpinner display={true} />}
    </div>
  );
}

export default function AddLinkDialog() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { saveLink } = useLinkMutation(queryClient);

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<LinkFormData>({
    resolver: zodResolver(LinkFormSchema),
  });

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  });

  const topicLoadOptions = (inputValue: string) =>
    getAllTopics(inputValue, user);
  const tagLoadOptions = (inputValue: string) => getAllTags(inputValue, user);

  const submitLink = handleSubmit(async (data) => {
    const payload = await getLinkPayload(data);
    saveLink.mutate(payload);
  });

  return (
    <Dialog.Root onOpenChange={() => saveLink.reset()}>
      <Dialog.Trigger>
        <button className="ml-4 rounded-2xl bg-slate-600 px-4 py-1 text-sm text-white focus:outline-none">
          Add Link
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-80" />
        <Dialog.Content className="fixed top-[50%] left-[50%] w-[90vw] max-w-[450px] translate-x-[-50%] translate-y-[-50%] rounded-md bg-white p-6 font-sans focus:outline-none">
          <div className="flex flex-col">
            <div className="flex flex-row justify-between">
              <Dialog.Title className="text-lg font-semibold text-gray-600">
                Save a new link
              </Dialog.Title>
              <Dialog.Close>
                <button
                  className="inline-flex h-[25px] w-[25px] appearance-none items-center justify-center rounded-full text-gray-700 hover:bg-slate-200 focus:shadow-gray-200 focus:outline-none"
                  aria-label="Close"
                >
                  <Cross2Icon />
                </button>
              </Dialog.Close>
            </div>
          </div>

          <form onSubmit={submitLink} className="mt-4 flex flex-col space-y-4">
            <input
              type="text"
              placeholder="Enter the link title"
              {...register("title")}
              className="rounded-md border border-gray-400 p-2 text-sm"
            />
            {errors.title && (
              <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
                {errors.title.message}
              </p>
            )}
            <input
              type="url"
              placeholder="Enter the link URL"
              {...register("url")}
              className="rounded-md border border-gray-400 p-2 text-sm"
            />
            {errors.url && (
              <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
                {errors.url.message}
              </p>
            )}
            <Controller
              name="topic"
              control={control}
              render={({ field }) => (
                <AsyncCreatableSelect
                  {...field}
                  loadOptions={topicLoadOptions}
                  placeholder="Enter topic"
                  className="flex-1 text-sm"
                  name="topic"
                />
              )}
            />

            <Controller
              name="tags"
              control={control}
              render={({ field }) => (
                <AsyncCreatableSelect
                  {...field}
                  placeholder="Enter tags"
                  loadOptions={tagLoadOptions}
                  className="flex-1 text-sm"
                  name="tag"
                  isMulti
                />
              )}
            />
            {errors.tags && (
              <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
                {errors.tags.message}
              </p>
            )}
            <SubmitButton
              success={saveLink.isSuccess}
              isSaving={saveLink.isLoading}
            />
          </form>

          <div className="mt-4 font-sans">
            {saveLink.isSuccess && (
              <p className="rounded-md bg-green-50 p-2 text-xs font-semibold text-green-700">
                Link had been saved.
              </p>
            )}
            {saveLink.isError && (
              <p className="rounded-md bg-red-50 p-2 text-xs font-semibold text-red-700">
                Link could not be saved due to an error.
              </p>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
