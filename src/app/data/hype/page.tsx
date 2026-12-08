import { dataRoomEntries } from "../entries";
import { entryMetadata } from "../entry-metadata";
import EntryPlaceholder from "../entry-placeholder";

const entry = dataRoomEntries.hype;
export const metadata = entryMetadata(entry);

export default function HypeThesisPage() {
  return <EntryPlaceholder entry={entry} />;
}
