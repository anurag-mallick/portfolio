/** The demos were designed on a dark ground, so they keep their own palette. */
export default function AppsLayout({ children }: { children: React.ReactNode }) {
  return <div className="lab">{children}</div>;
}
