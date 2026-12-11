import type { ServiceIconName } from "../_content/types";

const paths: Record<ServiceIconName, string> = {
  request: "M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6",
  phone: "M7 3H4a1 1 0 0 0-1 1 17 17 0 0 0 17 17 1 1 0 0 0 1-1v-3l-5-2-2 2c-3-1-6-4-7-7l2-2z",
  calendar: "M4 6h16v15H4z M4 10h16 M8 3v5 M16 3v5 M8 14h2 M14 14h2 M8 17h2",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z M12 6v6l4 2",
  bolt: "M13 2 4 14h7l-1 8 10-12h-7z",
  tools: "m14 7 3 3 4-4a6 6 0 0 1-7 8l-7 7-4-4 7-7a6 6 0 0 1 8-7z",
  clipboard: "M8 5H5v16h14V5h-3 M8 3h8v4H8z M8 12h8 M8 16h5",
  shield: "m12 2 8 4v5c0 5-3 9-8 11-5-2-8-6-8-11V6z m-4 10 3 3 5-5",
  light: "M8 17c0-3-3-3.5-3-7a7 7 0 0 1 14 0c0 3.5-3 4-3 7z M9 20h6 M10 22h4",
  network: "M9 3h6v5H9z M3 16h6v5H3z M15 16h6v5h-6z M12 8v4 M6 16v-4h12v4",
  check: "m5 12 4 4L19 6",
};

export default function ServiceIcon({ name }: { name: ServiceIconName }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
