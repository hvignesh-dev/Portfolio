/** Remounts on every navigation, so each page settles into place as it opens. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter flex grow flex-col">{children}</div>;
}
