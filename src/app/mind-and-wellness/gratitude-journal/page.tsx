import { ActivityPage, activityMetadata } from "@/components/wellness/ActivityPage";
import GratitudeJournal from "@/components/wellness/GratitudeJournal";

export const metadata = activityMetadata("gratitude-journal");

export default function Page() {
  return (
    <ActivityPage slug="gratitude-journal">
      <GratitudeJournal />
    </ActivityPage>
  );
}
