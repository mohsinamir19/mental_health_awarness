import { ActivityPage, activityMetadata } from "@/components/wellness/ActivityPage";
import DailyChallenge from "@/components/wellness/DailyChallenge";

export const metadata = activityMetadata("daily-challenge");

export default function Page() {
  return (
    <ActivityPage slug="daily-challenge">
      <DailyChallenge />
    </ActivityPage>
  );
}
