'use client';

import { ArrowUpRight, Mail } from 'lucide-react';
import { Contact } from '@/registry/blocks/contact';
import { hostOf } from '../shared/elsewhere';
import { Rise } from '../shared/rise';
import { page } from './paths';
import type { CasebookContent } from './types';

export function Hello({ content }: { content: CasebookContent }) {
  const { email, links, words } = content;
  return (
    <div id="contact" className="mt-24 scroll-mt-10 border-border border-t lg:mt-32">
      <Rise>
        <Contact
          className={`${page} py-20 lg:py-28`}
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
