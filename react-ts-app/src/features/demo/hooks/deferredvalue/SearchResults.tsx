import { use } from "react";
import { fetchData } from "./data";

type Album = {
  id: string | number;
  title: string;
  year: number;
};

type SearchResultsProps = {
  query: string;
};

export default function SearchResults({ query }: SearchResultsProps) {
  if (query === "") {
    return null;
  }

  // `use(fetchData())` suspends until data is ready
  const albums: Album[] = use(fetchData(`/search?q=${encodeURIComponent(query)}`));

  if (albums.length === 0) {
    return (
      <p>
        No matches for <i>"{query}"</i>
      </p>
    );
  }

  return (
    <ul>
      {albums.map((album) => (
        <li key={album.id}>
          {album.title} ({album.year})
        </li>
      ))}
    </ul>
  );
}
