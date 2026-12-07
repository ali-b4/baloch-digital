import { dataRoomEntries } from "../entries";
import { entryMetadata } from "../entry-metadata";
import EntryPlaceholder from "../entry-placeholder";

const entry = dataRoomEntries.cars;
export const metadata = entryMetadata(entry);

export default function CarsThesisPage() {
  return <EntryPlaceholder entry={entry} />;
}
