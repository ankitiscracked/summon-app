import { useRouter } from "next/router";
import Filter from "./Filter";
import ItemDropdown from "./ItemDropdowm";
import RelatedFilters from "./RelatedFilters";

export default function Filters({ filterMetadata }) {
  const router = useRouter();
  const appliedFilters = Array.isArray(router.query.filter)
    ? router.query.filter.map((f) => JSON.parse(f))
    : Array.of(JSON.parse(router.query.filter));

  function getTopAndRelatedFilters(filters) {
    let top, related;
    if (filters && filters.length) top = filters[0];
    if (filters.length > 1) related = filters.slice(1);
    return [top, related];
  }

  const [topTag, relatedTags] = getTopAndRelatedFilters(
    filterMetadata.relatedTags
  );
  const [topTopic, relatedTopics] = getTopAndRelatedFilters(
    filterMetadata.relatedTopics
  );
  const [topPublisher, relatedPublishers] = getTopAndRelatedFilters(
    filterMetadata.relatedPublishers
  );
  const [topAuthor, relatedAuthors] = getTopAndRelatedFilters(
    filterMetadata.relatedAuthors
  );

  console.log("filters: ", filterMetadata);

  return (
    <div
      className="mt-4 flex scroll-m-0 space-x-4 overflow-x-auto 
    [-ms-overflow-style:'none'] [scrollbar-width:'none'] [&::-webkit-scrollbar]:hidden"
    >
      {appliedFilters &&
        appliedFilters.length > 0 &&
        appliedFilters.map((f, index) => (
          <Filter filter={f} active={true} key={index} />
        ))}
      {topTag && <Filter filter={topTag} />}
      {relatedTags && (
        <RelatedFilters filters={relatedTags} placeholder="Tags" />
      )}
      {topTopic && <Filter filter={topTopic} />}
      {relatedTopics && (
        <RelatedFilters filters={relatedTopics} placeholder="Topics" />
      )}
      {topPublisher && <Filter filter={topPublisher} />}
      {relatedPublishers && (
        <RelatedFilters filters={relatedPublishers} placeholder="Publishers" />
      )}
      {topAuthor && <Filter filter={topAuthor} />}
      {relatedAuthors && (
        <RelatedFilters filters={relatedAuthors} placeholder="Authors" />
      )}
    </div>
  );
}
