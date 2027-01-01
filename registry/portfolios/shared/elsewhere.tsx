import { ArrowUpRight } from 'lucide-react';

export interface OutsideLink {
  label: string;
  href: string;
}

const focus =
  'rounded-sm focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4';

export const hostOf = (href: string) => {
  try {
    return new URL(href).host.replace(/^www\./, '');
  } catch {
    return href;
  }
};

export interface ElsewhereProps {
  links: OutsideLink[];
  opens: string;
}

export function Elsewhere({ links, opens }: ElsewhereProps) {
  return (
    <ul className="border-border border-t">
      {links.map((item) => (
        <li key={item.label} className="border-border border-b">
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className={`${focus} group flex items-center justify-between gap-6 py-6`}
          >
            <span>
              <span className="block font-semibold text-xl tracking-tight">{item.label}</span>
              <span className="mt-1 block text-muted-foreground">
                {opens.replace('{site}', hostOf(item.href))}
              </span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="size-5 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}
