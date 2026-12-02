import { ActivityPage, activityMetadata } from "@/components/wellness/ActivityPage";
import WordSearch from "@/components/wellness/WordSearch";

export const metadata = activityMetadata("word-search");

export default function Page() {
  return (
    <ActivityPage slug="word-search">
      <WordSearch />
    </ActivityPage>
  );
}
