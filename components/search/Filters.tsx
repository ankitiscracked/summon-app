import { useAppliedFilters } from "../../utils/renderUtils";
import { Filter, FilterMetadata } from "../../utils/types/queryTypes";
import RelatedFilters from "./RelatedFilters";
import SearchFilter from "./SearchFilter";

export default function Filters({
  filterMetadata,
}: {
  filterMetadata: FilterMetadata;
}) {
  const appliedFilters = useAppliedFilters();

  function getTopAndRelatedFilters(filters: Filter[]) {
    let top: Filter;
    let related: Filter[];
    if (filters && filters.length) top = filters[0];
    if (filters && filters.length > 1) related = filters.slice(1);
    return { top, related };
  }

  const { top: topTag, related: relatedTags } = getTopAndRelatedFilters(
    filterMetadata.relatedTags
  );
  const { top: topTopic, related: relatedTopics } = getTopAndRelatedFilters(
    filterMetadata.relatedTopics
  );
  const { top: topPublisher, related: relatedPublishers } =
    getTopAndRelatedFilters(filterMetadata.relatedPublishers);
  const { top: topAuthor, related: relatedAuthors } = getTopAndRelatedFilters(
    filterMetadata.relatedAuthors
  );

  return (
    <div
      className="mt-4 flex scroll-m-0 space-x-4 overflow-x-auto 
    [-ms-overflow-style:'none'] [scrollbar-width:'none'] [&::-webkit-scrollbar]:hidden"
    >
      {appliedFilters &&
        appliedFilters.length > 0 &&
        appliedFilters.map((f, index) => (
          <SearchFilter filter={f} active={true} key={index} />
        ))}
      {topTag && <SearchFilter filter={topTag} />}
      {relatedTags && (
        <RelatedFilters filters={relatedTags} placeholder="Tags" />
      )}
      {topTopic && <SearchFilter filter={topTopic} />}
      {relatedTopics && (
        <RelatedFilters filters={relatedTopics} placeholder="Topics" />
      )}
      {topPublisher && <SearchFilter filter={topPublisher} />}
      {relatedPublishers && (
        <RelatedFilters filters={relatedPublishers} placeholder="Publishers" />
      )}
      {topAuthor && <SearchFilter filter={topAuthor} />}
      {relatedAuthors && (
        <RelatedFilters filters={relatedAuthors} placeholder="Authors" />
      )}
    </div>
  );
}
