import "./site26.css";

/** The homepage brings its own header, footer and styles (site26.css, scoped under .s26). */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex-1">{children}</div>;
}
