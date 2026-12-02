import type { EventRecognition } from "@/lib/types";
import { RECOGNITION_HELP, RECOGNITION_LABEL } from "./dates";

const STYLE: Record<EventRecognition, string> = {
  federal: "bg-teal-700 text-white",
  organization: "bg-mist-100 text-teal-700 border border-teal-700/30",
  international: "bg-surface text-teal-700 border border-teal-700",
  independent: "bg-apricot-400/25 text-ink border border-apricot-500",
};

export function RecognitionBadge({ recognition }: { recognition: EventRecognition }) {
  return (
    <span
      title={RECOGNITION_HELP[recognition]}
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${STYLE[recognition]}`}
    >
      {RECOGNITION_LABEL[recognition]}
    </span>
  );
}
