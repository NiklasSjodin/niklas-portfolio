import localFont from "next/font/local";

// Only the notes use the mono face, so it is loaded and preloaded here rather
// than on every page. Without the preload, the date and tags change width when
// it arrives and push the text below them.
const geistMono = localFont({
  src: "../../assets/geist-mono-latin-variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export default function NotesLayout({ children }: LayoutProps<"/notes">) {
  return <div className={geistMono.variable}>{children}</div>;
}
