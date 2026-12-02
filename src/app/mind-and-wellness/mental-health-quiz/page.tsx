import { ActivityPage, activityMetadata } from "@/components/wellness/ActivityPage";
import Quiz from "@/components/wellness/Quiz";

export const metadata = activityMetadata("mental-health-quiz");

export default function Page() {
  return (
    <ActivityPage slug="mental-health-quiz">
      <Quiz />
    </ActivityPage>
  );
}
