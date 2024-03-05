import { Orama, create, insertMultiple, search } from "@orama/orama";
import axios from "axios";
import { User } from "firebase/auth";
import { useEffect } from "react";
import { SUMMON_API_BASE } from "./constants";
import { Tag, Topic } from "./types/commonTypes";
import { Link, LinkMix } from "./types/linkTypes";
import { Session } from "./types/sessionTypes";
import { useAuth } from "./useAuth";
import { Stream } from "./types/streamTypes";

let linksIndex: Orama;
let sessionsIndex: Orama;
let topicsIndex: Orama;
let tagsIndex: Orama;
let linkMixesIndex: Orama;
let streamsIndex: Orama;

const loadLinksIndex = async (user: User) => {
  if (linksIndex !== undefined) return;

  linksIndex = await create({
    schema: {
      title: "string",
      url: "string",
      metadata: {
        title: "string",
        description: "string",
      },
    },
    id: "summon-links-index",
  });
  const links = await axios.get(`${SUMMON_API_BASE}/links`, {
    headers: { idToken: await user.getIdToken() },
  });
  await insertMultiple(linksIndex, links.data);
};

const loadSessionsIndex = async (user: User) => {
  if (sessionsIndex !== undefined) return;

  sessionsIndex = await create({
    schema: {
      title: "string",
      description: {
        chunks: "string[]",
      },
    },
    id: "summon-sessions-index",
  });
  const sessions = await axios.get(`${SUMMON_API_BASE}/sess`, {
    headers: { idToken: await user.getIdToken() },
  });
  await insertMultiple(sessionsIndex, sessions.data);
};

const loadTopicsIndex = async (user: User) => {
  if (topicsIndex !== undefined) return;

  topicsIndex = await create({
    schema: {
      title: "string",
    },
    id: "summon-topics-index",
  });
  const topics = await axios.get(`${SUMMON_API_BASE}/topics`, {
    headers: { idToken: await user.getIdToken() },
  });
  await insertMultiple(topicsIndex, topics.data);
};

const loadTagsIndex = async (user: User) => {
  if (tagsIndex !== undefined) return;

  tagsIndex = await create({
    schema: {
      title: "string",
    },
    id: "summon-tags-index",
  });
  const tags = await axios.get(`${SUMMON_API_BASE}/tags`, {
    headers: { idToken: await user.getIdToken() },
  });
  await insertMultiple(tagsIndex, tags.data);
};

const loadLinkMixesIndex = async (user: User) => {
  if (linkMixesIndex !== undefined) return;

  linkMixesIndex = await create({
    schema: {
      title: "string",
      description: "string",
    },
    id: "summon-linkmixes-index",
  });
  const linkMixes = await axios.get(`${SUMMON_API_BASE}/linkmixes`, {
    headers: { idToken: await user.getIdToken() },
  });

  await insertMultiple(linkMixesIndex, linkMixes.data);
};

const loadStreamsIndex = async (user: User) => {
  if (streamsIndex !== undefined) return;

  streamsIndex = await create({
    schema: {
      title: "string",
      description: "string",
    },
    id: "summon-streams-index",
  });

  const streams = await axios.get(`${SUMMON_API_BASE}/streams`, {
    headers: { idToken: await user.getIdToken() },
  });

  await insertMultiple(streamsIndex, streams.data);
};

export const searchIndex = async (query: string) => {
  const result = await Promise.all([
    search(linksIndex, { term: query }),
    search(sessionsIndex, { term: query }),
    search(topicsIndex, { term: query }),
    search(tagsIndex, { term: query }),
    search(linkMixesIndex, { term: query }),
    search(streamsIndex, { term: query }),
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
  const streams = result[5].hits.map(
    (hit) => hit.document as unknown as Stream
  );

  return {
    links: links,
    sessions: sessions,
    topics: topics,
    tags: tags,
    linkMixes: linkMixes,
    streams: streams,
  };
};

export const useLoadSearchIndexes = async () => {
  const { currentUser: user } = useAuth();

  useEffect(() => {
    const load = async () => {
      await loadLinksIndex(user);
      await loadSessionsIndex(user);
      await loadTopicsIndex(user);
      await loadTagsIndex(user);
      await loadLinkMixesIndex(user);
      await loadStreamsIndex(user);
    };

    if (user) {
      load();
    }
  }, []);
};
