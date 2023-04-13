export const checkHttpUrl = (text: string) => {
  let givenURL;
  try {
    givenURL = new URL(text);
  } catch (error) {
    return false;
  }
  return givenURL.protocol === "http:" || givenURL.protocol === "https:";
};
