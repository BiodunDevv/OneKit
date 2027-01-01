'use client';

import { ArrowUpRight, Mail } from 'lucide-react';
import { Contact } from '@/registry/blocks/contact';
import { hostOf, type OutsideLink } from './elsewhere';
import { Rise } from './rise';
import type { BasicWords } from './words';

export interface HelloProps {
  email: string;
  links: OutsideLink[];
  words: BasicWords;
  className?: string;
}

export function Hello({ email, links, words, className }: HelloProps) {
  return (
    <div id="contact" className="scroll-mt-16">
      <Rise>
        <Contact
          className={className}
          ways={[
            { label: words.email, value: email, href: `mailto:${email}`, icon: <Mail /> },
            ...links.slice(0, 1).map((item) => ({
              label: item.label,
              value: words.opens.replace('{site}', hostOf(item.href)),
              href: item.href,
              newTab: true,
              icon: <ArrowUpRight />,
            })),
          ]}
          labels={{
            title: words.ask,
            text: words.askAbout,
            send: words.write,
            doneTitle: words.opened,
            doneText: words.openedAbout,
            another: words.again,
          }}
          onSend={(note) => {
            const body = `${note.message}\n\n${note.name}\n${note.email}`;
            location.href = `mailto:${email}?subject=${encodeURIComponent(words.subject)}&body=${encodeURIComponent(body)}`;
          }}
        />
      </Rise>
    </div>
  );
}
