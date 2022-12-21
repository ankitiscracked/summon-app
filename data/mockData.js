import { faker } from "@faker-js/faker";
import { times } from "lodash";

export const mockHomePageData = {
  recentObjects: {
    links: [
      {
        title: "",
        url: "",
        lastOpened: "",
        noOfTimesOpened: "",
      },
      {
        title: "",
        url: "",
        lastOpened: "",
        noOfTimesOpened: "",
      },
    ],
    sessions: [],
    projects: [],
    notes: [],
  },
  links: {
    top: [],
    common: [],
    todayAndYesterday: [],
    pastWeek: [],
    pastMonth: [],
  },
  sessions: {
    top: [],
    todayAndYesterday: [],
    pastWeek: [],
    pastMonth: [],
  },
  projects: {
    top: [],
    todayAndYesterday: [],
    pastWeek: [],
    pastMonth: [],
  },
  notes: {
    todayAndYesterday: [],
    pastWeek: [],
    pastMonth: [],
  },
};

export function getMockLinks() {
  const generator = (loopCount, wordCount) =>
    times(loopCount, () => ({
      title: faker.random.words(wordCount),
      url: faker.internet.url(),
    }));

  const commonWebsites = times(5, () => faker.internet.url());

  const top = generator(5, 3);
  const common = commonWebsites;
  const todayAndYesterday = generator(5, 5);
  const pastWeek = generator(15, 5);
  const pastMonth = generator(30, 5);

  return {
    top: top,
    common: common,
    todayAndYesterday: todayAndYesterday,
    pastWeek: pastWeek,
    pastMonth: pastMonth,
  };
}

export function getMockSessions() {
  const generator = (loopCount, noOfLinks, wordCount, noOfPastDays) =>
    times(loopCount, () => ({
      title: faker.random.words(wordCount),
      tag: `# ${faker.word.noun(10)}`,
      linksCount: faker.datatype.number(noOfLinks),
      tabGroupCount: faker.datatype.number(noOfLinks),
      linkBundleCount: faker.datatype.number(noOfLinks),
      lastResumedOn: faker.date.recent(noOfPastDays).toISOString,
      frequentLinks: times(3, () => ({
        title: faker.random.word(3),
        url: faker.internet.url(),
      })),
      recentTabGroups: times(5, () => ({
        title: faker.random.words(3),
        links: times(5, () => faker.internet.url()),
        linksCount: faker.datatype.number(50),
        lastResumedOn: faker.datatype.number(10),
      })),
      recentLinkBundles: times(5, () => ({
        title: faker.random.words(3),
        links: times(5, () => faker.internet.url()),
        linksCount: faker.datatype.number(50),
        lastResumedOn: faker.datatype.number(10),
      })),
    }));

  const top = generator(3, 200, 3, 10);
  const todayAndYesterday = generator(5, 100, 5, 1);
  const pastWeek = generator(7, 100, 3, 14);
  const pastMonth = generator(12, 100, 5, 60);

  return {
    top: top,
    todayAndYesterday: todayAndYesterday,
    pastWeek: pastWeek,
    pastMonth: pastMonth,
  };
}

export function getMockProjects() {
  const generator = (loopCount, noOfLinks, wordCount, noOfPastDays) =>
    times(loopCount, () => ({
      title: faker.random.words(wordCount),
      taskType: faker.random.words(3),
      tag: `# ${faker.word.noun(10)}`,
      linksCount: faker.datatype.number(noOfLinks),
      tabGroupCount: faker.datatype.number(noOfLinks),
      linkBundleCount: faker.datatype.number(noOfLinks),
      lastResumedOn: faker.date.recent(noOfPastDays).toISOString,
      frequentLinks: times(3, () => ({
        title: faker.random.word(3),
        url: faker.internet.url(),
      })),
      recentTabGroups: times(5, () => ({
        title: faker.random.words(3),
        links: times(5, () => faker.internet.url()),
        linksCount: faker.datatype.number(50),
        lastResumedOn: faker.datatype.number(10),
      })),
      recentLinkBundles: times(5, () => ({
        title: faker.random.words(3),
        links: times(5, () => faker.internet.url()),
        linksCount: faker.datatype.number(50),
        lastResumedOn: faker.datatype.number(10),
      })),
    }));

  const top = generator(4, 200, 3, 10);
  const todayAndYesterday = generator(5, 100, 5, 1);
  const pastWeek = generator(7, 100, 3, 14);
  const pastMonth = generator(212, 100, 5, 60);

  return {
    top: top,
    todayAndYesterday: todayAndYesterday,
    pastWeek: pastWeek,
    pastMonth: pastMonth,
  };
}

export function getMockNotes() {
  const noteContexts = ["Link", "Session", "Project"];

  const generator = (loopCount) =>
    times(loopCount, () => ({
      note: faker.random.words(30),
      type: noteContexts[Math.floor(Math.random() * noteContexts.length)],
      in: faker.random.words(3),
    }));

  const todayAndYesterday = generator(10);
  const pastWeek = generator(20);
  const pastMonth = generator(30);

  return {
    todayAndYesterday: todayAndYesterday,
    pastWeek: pastWeek,
    pastMonth: pastMonth,
  };
}
