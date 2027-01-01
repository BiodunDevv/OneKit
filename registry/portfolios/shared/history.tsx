export interface HistoryItem {
  years: string;
  role: string;
  place: string;
  about: string;
}

export function History({ items }: { items: HistoryItem[] }) {
  return (
    <ol className="border-border border-t">
      {items.map((item) => (
        <li
          key={`${item.years}${item.place}`}
          className="grid gap-x-8 gap-y-1 border-border border-b py-6 sm:grid-cols-[9rem_1fr]"
        >
          <p className="text-muted-foreground tabular-nums sm:pt-0.5">{item.years}</p>
          <div>
            <h3 className="font-semibold text-xl tracking-tight">
              {item.role}, {item.place}
            </h3>
            <p className="mt-1 max-w-prose text-pretty text-muted-foreground">{item.about}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
