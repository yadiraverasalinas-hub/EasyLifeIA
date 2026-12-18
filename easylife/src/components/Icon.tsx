const paths = {
  pantry: "M5 3h14v18H5z M5 10h14 M8 7h2 M8 14h2",
  recipes: "M5 4h13a1 1 0 0 1 1 1v15H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2 M4 17a2 2 0 0 1 2-2h13 M8 8h7 M8 11h5",
  calendar: "M4 6h16v14H4z M8 3v6 M16 3v6 M4 11h16 M8 15h2 M14 15h2",
  cart: "M3 4h2l3 11h10l3-7H6 M9 20h.01 M17 20h.01",
  wallet: "M20 8V5H5a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h16v-5 M3 8h17a1 1 0 0 1 1 1v5h-5a3 3 0 0 1 0-6 M16 11h.01",
  user: "M20 21a8 8 0 0 0-16 0 M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z",
  more: "M5 12h.01 M12 12h.01 M19 12h.01",
  bell: "M18 8a6 6 0 0 0-12 0c0 7-2 7-2 9h16c0-2-2-2-2-9 M10 21h4",
  chat: "M4 5h16v11H9l-5 4z M8 9h8 M8 12h5",
  close: "M6 6l12 12 M18 6 6 18",
  plus: "M12 5v14 M5 12h14",
  search: "M16 16l4 4 M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z",
  edit: "M14 6l4 4 M4 20l4-1L20 7l-4-4L4 15z",
  trash: "M4 6h16 M9 6V3h6v3 M6 6l1 15h10l1-15 M10 10v7 M14 10v7",
  alert: "M12 9v4 M12 16h.01 M10.4 4.9 3 18a1 1 0 0 0 .9 1.5h16.2A1 1 0 0 0 21 18L13.6 4.9a1.8 1.8 0 0 0-3.2 0z",
  chevron: "m9 6 6 6-6 6",
  send: "m3 4 18 8-18 8 4-8-4-8z M7 12h14",
};

export type IconName = keyof typeof paths;

export default function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
