import { ActivityPage, activityMetadata } from "@/components/wellness/ActivityPage";
import MythVsFact from "@/components/wellness/MythVsFact";

export const metadata = activityMetadata("myth-vs-fact");

export default function Page() {
  return (
    <ActivityPage slug="myth-vs-fact">
      <MythVsFact />
    </ActivityPage>
  );
}
