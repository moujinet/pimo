export function NavSidePanel({ children }: { children: React.ReactNode }) {
  return (
    <aside className="relative w-1/4">
      <div className="flex flex-col gap-8 p-6 min-h-screen sticky top-0">{children}</div>
    </aside>
  );
}
