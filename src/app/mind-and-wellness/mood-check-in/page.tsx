import { ActivityPage, activityMetadata } from "@/components/wellness/ActivityPage";
import MoodCheckIn from "@/components/wellness/MoodCheckIn";

export const metadata = activityMetadata("mood-check-in");

export default function Page() {
  return (
    <ActivityPage slug="mood-check-in">
      <MoodCheckIn />
    </ActivityPage>
  );
}
