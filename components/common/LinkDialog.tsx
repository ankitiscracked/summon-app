import * as Dialog from "@radix-ui/react-dialog";
import { Cross2Icon } from "@radix-ui/react-icons";

import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { ReactElement, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useQueryClient } from "react-query";
import AsyncCreatableSelect from "react-select/async-creatable";
import { getAllTags, getAllTopics, getLinkPayload } from "../../utils/apiUtils";
import { checkHttpUrl } from "../../utils/appUtils";
import { SUMMON_API_BASE } from "../../utils/constants";
import { useLinkMutation } from "../../utils/renderUtils";

import { useAuth } from "../../utils/useAuth";
import LoadingSpinner from "../messages/LoadingSpinner";

import isEmpty from "lodash/isEmpty";
import {
  Link,
  LinkFormData,
  LinkFormSchema,
  LinkMetadata,
} from "../../utils/types/linkTypes";
import { EditedLinkAction } from "../../utils/types/userActionTypes";

function SubmitButton({ isSaving }: { isSaving: boolean }) {
  return (
    <div className="flex items-center space-x-2">
      <button
        disabled={isSaving}
        type="submit"
        className="max-w-max rounded-md border bg-slate-600
          py-1 px-4 text-white outline-none
      hover:bg-slate-700 focus:ring-1 focus:ring-slate-400 focus:ring-offset-2
      disabled:opacity-25"
      >
        Submit
      </button>
      {isSaving && <LoadingSpinner display={true} />}
    </div>
  );
}

export default function LinkDialog({
  trigger,
  link,
  setEditedLink,
}: {
  trigger?: ReactElement;
  link?: Link;
  setEditedLink?: EditedLinkAction;
}) {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const { saveLink, updateLink } = useLinkMutation(queryClient);
  const [urlFromClipboard, setUrlFromClipboard] = useState("");
  const [isGettingTitle, setIsGettingTitle] = useState(false);
  const [opened, setOpened] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<LinkFormData>({
    defaultValues: {
      title: "",
      url: "",
    },
    resolver: zodResolver(LinkFormSchema),
  });

  useEffect(() => {
    // const getClipboardText = async () => {
    //   const text = await navigator.clipboard.readText();
    //   if (checkHttpUrl(text)) {
    //     setUrlFromClipboard(text);
    //   }
    // };
    // getClipboardText();
  }, []);

  useEffect(() => {
    if (link) {
      setValue("title", link.title);
      setValue("url", link.url);
      if (link.topic) {
        setValue("topic", { label: link.topic.name, value: link.topic.name });
      }
      if (link.tags) {
        setValue(
          "tags",
          link.tags.map((tag) => ({ label: tag.name, value: tag.name }))
        );
      }
    } else {
      reset();
    }
  }, [link]);

  const topicLoadOptions = (inputValue: string) =>
    getAllTopics(inputValue, user);
  const tagLoadOptions = (inputValue: string) => getAllTags(inputValue, user);

  const submitLink = handleSubmit(async (data) => {
    const payload = await getLinkPayload(data, true);
    if (link) {
      updateLink.mutate({ ...payload, id: link.id });
    } else {
      saveLink.mutate(payload);
    }
  });

  async function populateLinkData() {
    setIsGettingTitle(true);
    if (isEmpty(watch("title"))) {
      try {
        const result = await axios.get(
          `${SUMMON_API_BASE}/links/metadata?url=${urlFromClipboard}`,
          {
            headers: { idToken: await user.getIdToken(true) },
          }
        );

        const metadata = result.data as LinkMetadata;
        setValue("title", metadata.title);
      } catch (error) {
        console.log(error);
      }
    }
    setValue("url", urlFromClipboard);
    setIsGettingTitle(false);
  }

  function toggeleDialogDisplay(opened: boolean) {
    if (opened) {
      saveLink.reset();
      setOpened(true);
    } else {
      if (link) {
        setEditedLink(null);
      } else {
        setOpened(false);
      }
    }
  }

  return (
    <Dialog.Root
      open={Boolean(link) || opened}
      onOpenChange={toggeleDialogDisplay}
    >
      {trigger}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-80" />
        <Dialog.Content className="fixed top-[50%] left-[50%] w-[90vw] max-w-[450px] translate-x-[-50%] translate-y-[-50%] rounded-md bg-white p-6 font-sans focus:outline-none">
          <div className="flex flex-col">
            <div className="flex flex-row justify-between">
              <Dialog.Title className="text-lg font-semibold text-gray-600">
                {link ? "Update link" : "Save a new link"}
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
              value={!watch("title") ? link && link.title : watch("title")}
            />
            {errors.title && (
              <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
                {errors.title.message}
              </p>
            )}
            {link ? (
              <input
                type="url"
                placeholder="Enter the link URL"
                {...register("url")}
                className="rounded-md border border-gray-400 p-2 text-sm disabled:bg-gray-200"
                value={link.url}
                disabled
              />
            ) : (
              <input
                type="url"
                placeholder="Enter the link URL"
                {...register("url")}
                className="rounded-md border border-gray-400 p-2 text-sm"
                value={!watch("url") ? link && link.url : watch("url")}
              />
            )}
            {errors.url && (
              <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
                {errors.url.message}
              </p>
            )}
            <Controller
              name="topic"
              control={control}
              render={({ field: { onChange, onBlur, value, ref } }) => (
                <AsyncCreatableSelect
                  value={
                    !value
                      ? link &&
                        link.topic && {
                          label: link.topic.name,
                          value: link.topic.name,
                        }
                      : value
                  }
                  loadOptions={topicLoadOptions}
                  placeholder="Enter topic"
                  className="flex-1 text-sm"
                  name="topic"
                  onChange={onChange}
                  onBlur={onBlur}
                  ref={ref}
                />
              )}
            />

            <Controller
              name="tags"
              control={control}
              render={({ field: { onChange, onBlur, value, ref } }) => (
                <AsyncCreatableSelect
                  value={
                    !value
                      ? link &&
                        link.tags &&
                        link.tags.map((tag) => ({
                          label: tag.name,
                          value: tag.name,
                        }))
                      : value
                  }
                  placeholder="Enter tags"
                  loadOptions={tagLoadOptions}
                  className="flex-1 text-sm"
                  name="tag"
                  onChange={onChange}
                  onBlur={onBlur}
                  ref={ref}
                  isMulti
                />
              )}
            />
            {errors.tags && (
              <p className="rounded-md bg-red-50 p-1 text-xs text-red-500">
                {errors.tags.message}
              </p>
            )}
            <div className="mt-4 flex items-center justify-between">
              <SubmitButton
                isSaving={saveLink.isLoading || updateLink.isLoading}
              />
              {isGettingTitle && (
                <div className="flex items-center space-x-2 rounded-md bg-blue-50">
                  <p className="px-2 py-1 text-sm text-blue-700">
                    Getting the link title
                  </p>
                  <LoadingSpinner display={true} />
                </div>
              )}
            </div>
          </form>

          <div className="mt-4 font-sans">
            {saveLink.isSuccess && (
              <p className="rounded-md bg-green-50 p-2 text-xs font-semibold text-green-700">
                Link had been saved.
              </p>
            )}
            {updateLink.isSuccess && (
              <p className="rounded-md bg-green-50 p-2 text-xs font-semibold text-green-700">
                Link had been updated.
              </p>
            )}
            {saveLink.isError && (
              <p className="rounded-md bg-red-50 p-2 text-xs font-semibold text-red-700">
                Link could not be saved due to an error.
              </p>
            )}
            {updateLink.isError && (
              <p className="rounded-md bg-red-50 p-2 text-xs font-semibold text-red-700">
                Link could not be updated due to an error.
              </p>
            )}
          </div>
          {urlFromClipboard &&
            isEmpty(watch("url")) &&
            !(saveLink.isSuccess || saveLink.isLoading || saveLink.isError) && (
              <div className="flex flex-col space-y-2 rounded-md border border-blue-500 p-2">
                <p className="text-xs font-semibold">Link from the clipboard</p>
                <div className="flex items-center justify-between">
                  <p className="rounded-sm bg-blue-100 py-1 px-2 text-xs text-blue-700">
                    {urlFromClipboard}
                  </p>
                  <button
                    className="mx-2 rounded-xl bg-blue-700 px-2 py-1 text-xs text-white"
                    onClick={populateLinkData}
                  >
                    Paste
                  </button>
                </div>
              </div>
            )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
