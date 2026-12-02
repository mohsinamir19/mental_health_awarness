import { ActivityPage, activityMetadata } from "@/components/wellness/ActivityPage";
import Breathing from "@/components/wellness/Breathing";

export const metadata = activityMetadata("breathing-exercise");

export default function Page() {
  return (
    <ActivityPage slug="breathing-exercise">
      <Breathing />
    </ActivityPage>
  );
}
