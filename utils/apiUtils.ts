import axios from "axios";
const SUMMON_API_BASE = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
import type { User } from "firebase/auth";
import { SelectStream } from "./types/streamTypes";
import { LinkFormData, LinkPayload } from "./types/linkTypes";

export const getAllTopics = async (inputValue: string, user: User) => {
  let options = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/topics?query=${inputValue}`,
      { headers: { idToken: await user.getIdToken(true) } }
    );
    if (response.status >= 200 && response.status <= 209) {
      const topics = response.data as string[];
      options = topics?.map((topic) => ({ label: topic, value: topic }));
    }
  } catch (error) {
    console.log(error);
  }

  return options;
};

export const getAllTags = async (inputValue: string, user: User) => {
  let options = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/tags?query=${inputValue}`,
      { headers: { idToken: await user.getIdToken(true) } }
    );
    if (response.status >= 200 && response.status <= 209) {
      const tags = response.data as string[];
      options = tags?.map((tag) => ({ label: tag, value: tag }));
    }
  } catch (error) {
    console.log(error);
  }

  return options;
};

export const getAllStreams = async (inputValue: string, user: User) => {
  let options = [];

  try {
    const response = await axios.get(
      `${SUMMON_API_BASE}/streams?query=${inputValue}`,
      { headers: { idToken: await user.getIdToken(true) } }
    );
    if (response.status >= 200 && response.status <= 209) {
      options = response.data as SelectStream[];
    }
  } catch (error) {
    console.log(error);
  }

  return options;
};

export const getLinkPayload = async (
  formData: LinkFormData,
  update: boolean
) => {
  const payload = <LinkPayload>{};

  payload.title = formData.title;
  if (!update) {
    payload.url = formData.url;
  }
  if (formData.topic) payload.topic = formData.topic.value;
  if (formData.tags) payload.tags = formData.tags.map((tag) => tag.value);

  return payload;
};
