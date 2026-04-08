import { MemoCard } from "./memo-card";

export function MemoList() {
  return (
    <ul className="flex flex-col">
      <li className="py-6 px-4 border-t">
        <MemoCard />
      </li>
      <li className="py-6 px-4 border-t">
        <MemoCard />
      </li>
    </ul>
  );
}
