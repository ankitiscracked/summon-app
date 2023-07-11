import { Orama, create, insertMultiple, search } from "@orama/orama";
import axios from "axios";
import { User } from "firebase/auth";
import { SUMMON_API_BASE } from "./constants";
import { Link, LinkMix, Session, Tag, Topic } from "./types";
import { useAuth } from "./useAuth";

let linksIndex: Orama;
let sessionsIndex: Orama;
let topicsIndex: Orama;
let tagsIndex: Orama;
let linkMixesIndex: Orama;

const loadLinksIndex = async (user: User) => {
  linksIndex = await create({
    schema: {
      title: "string",
      url: "string",
    },
    id: "summon-links-index",
  });
  const links = await axios.get(`${SUMMON_API_BASE}/links`, {
    headers: { idToken: await user.getIdToken(true) },
  });
  await insertMultiple(linksIndex, links.data);
};

const loadSessionsIndex = async (user: User) => {
  sessionsIndex = await create({
    schema: {
      title: "string",
    },
    id: "summon-sessions-index",
  });
  const sessions = await axios.get(`${SUMMON_API_BASE}/sess`, {
    headers: { idToken: await user.getIdToken(true) },
  });
  await insertMultiple(sessionsIndex, sessions.data);
};

const loadTopicsIndex = async (user: User) => {
  topicsIndex = await create({
    schema: {
      title: "string",
    },
    id: "summon-topics-index",
  });
  const topics = await axios.get(`${SUMMON_API_BASE}/topics`, {
    headers: { idToken: await user.getIdToken(true) },
  });
  await insertMultiple(topicsIndex, topics.data);
};

const loadTagsIndex = async (user: User) => {
  tagsIndex = await create({
    schema: {
      title: "string",
    },
    id: "summon-tags-index",
  });
  const tags = await axios.get(`${SUMMON_API_BASE}/tags`, {
    headers: { idToken: await user.getIdToken(true) },
  });
  await insertMultiple(tagsIndex, tags.data);
};

const loadLinkMixesIndex = async (user: User) => {
  linkMixesIndex = await create({
    schema: {
      title: "string",
    },
    id: "summon-linkmixes-index",
  });
  const linkMixes = await axios.get(`${SUMMON_API_BASE}/linkmixes`, {
    headers: { idToken: await user.getIdToken(true) },
  });

  await insertMultiple(linkMixesIndex, linkMixes.data);
};

export const searchIndex = async (query: string) => {
  const result = await Promise.all([
    search(linksIndex, { term: query }),
    search(sessionsIndex, { term: query }),
    search(topicsIndex, { term: query }),
    search(tagsIndex, { term: query }),
    search(linkMixesIndex, { term: query }),
  ]);

  const links = result[0].hits.map((hit) => hit.document as unknown as Link);
  const sessions = result[1].hits.map(
    (hit) => hit.document as unknown as Session
  );
  const topics = result[2].hits.map((hit) => hit.document as unknown as Topic);
  const tags = result[3].hits.map((hit) => hit.document as unknown as Tag);
  const linkMixes = result[4].hits.map(
    (hit) => hit.document as unknown as LinkMix
  );
  return {
    links: links,
    sessions: sessions,
    topics: topics,
    tags: tags,
    linkMixes: linkMixes,
  };
};

export const useLoadSearchIndexes = async () => {
  const { user } = useAuth();
  loadLinksIndex(user);
  loadSessionsIndex(user);
  loadTopicsIndex(user);
  loadTagsIndex(user);
  loadLinkMixesIndex(user);
};
