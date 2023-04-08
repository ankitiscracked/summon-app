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
      <div className="prose prose-slate mx-auto mt-32 w-1/2 max-w-none font-sans">
        <p className="text-4xl font-bold">{matterData.title}</p>
        <p className="font-semibold">Revised at: {matterData.date}</p>
        <div dangerouslySetInnerHTML={{ __html: content }}></div>
      </div>
      <PublicFooter />
    </>
  );
}
