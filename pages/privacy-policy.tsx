import path from "path";
import fs from "fs";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import PublicHeader from "../components/common/PublicHeader";
import PublicFooter from "../components/common/PublicFooter";

export async function getStaticProps() {
  const markdownPath = path.join(process.cwd(), "privacyPolicy.md");
  const markdown = fs.readFileSync(markdownPath, "utf-8");
  const matterResult = matter(markdown);
  const processedContent = await remark()
    .use(html)
    .process(matterResult.content);

  return {
    props: {
      matterData: matterResult.data,
      content: processedContent.toString(),
    },
  };
}

export default function PrivacyPolicy({ matterData, content }) {
  return (
    <>
      <PublicHeader />
      <div className="prose prose-slate mx-8 mt-8 flex flex-col font-sans lg:mt-32 lg:w-1/2">
        <span className="inline-block text-xl font-bold text-gray-800 lg:text-4xl">
          {matterData.title}
        </span>
        <span className="text-sm text-gray-600 lg:font-semibold">
          Revised at: {matterData.date}
        </span>
        <div
          className="text-sm text-gray-700"
          dangerouslySetInnerHTML={{ __html: content }}
        ></div>
      </div>
      <PublicFooter />
    </>
  );
}
