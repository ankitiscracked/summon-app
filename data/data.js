import axios from "axios";

const SERVER_BASE = "http://localhost:3001";

export const fetchHomePageLinks = async () => {
  const homePageLinks = await axios(`SERVER_BASE/links/homePageLinks`);
  return homePageLinks;
};
