'use client';

import { useEffect, useRef, useState } from 'react';
import { Button } from '@/registry/ui/button';
import { MessageBubble, MessageBubbleContent } from '@/registry/ui/message-bubble';
import { ThinkingOrb } from '@/registry/ui/thinking-orb';
import { useStill } from '../shared/still';
import { page, Two, title } from './header';
import type { NightShiftContent } from './types';

function Typed({ text, onDone }: { text: string; onDone: () => void }) {
  const still = useStill();
  const all = text.split(' ');
  const [count, setCount] = useState(0);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    if (still) {
      setCount(all.length);
      done.current();
      return;
    }
    if (count >= all.length) {
      done.current();
      return;
    }
    const timer = setTimeout(() => setCount(count + 1), count ? 38 : 750);
    return () => clearTimeout(timer);
  }, [count, still, all.length]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="grid">
        <span className="invisible col-start-1 row-start-1">{text}</span>
        <span className="col-start-1 row-start-1">{all.slice(0, count).join(' ')}</span>
      </span>
    </>
  );
}

export function Answers({ content }: { content: NightShiftContent }) {
  const { questions, words } = content;
  const [asked, setAsked] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const log = useRef<HTMLDivElement>(null);
  const still = useStill();
  const left = questions.filter((item) => !asked.includes(item.id));

  useEffect(() => {
    if (!asked.length) return;
    const node = log.current;
    node?.scrollTo({ top: node.scrollHeight, behavior: still ? 'auto' : 'smooth' });
  }, [asked, still]);

  return (
    <section aria-labelledby="questions-title" className="border-border border-t">
      <div className={`${page} grid gap-x-16 gap-y-10 py-24 lg:grid-cols-[1fr_1.3fr] lg:py-36`}>
        <div>
          <h2 id="questions-title" className={title}>
            <Two text={words.questions} />
          </h2>
          <p className="mt-5 max-w-sm text-pretty text-lg text-muted-foreground">
            {words.questionsAbout}
          </p>
        </div>
        <div
          data-part="panel"
          className="flex h-[36rem] flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground"
        >
          <div
            ref={log}
            role="log"
            aria-label={words.questions.join(' ')}
            // biome-ignore lint/a11y/noNoninteractiveTabindex: long talks can be scrolled with the keys
            tabIndex={0}
            className="flex flex-1 flex-col gap-4 overflow-y-auto p-5 focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-2 sm:p-7"
          >
            {asked.length ? null : (
              <div className="m-auto text-muted-foreground">
                <ThinkingOrb state="waiting" size={120} label={words.assistant} />
              </div>
            )}
            {asked.map((id) => {
              const item = questions.find((each) => each.id === id);
              if (!item) return null;
              return (
                <div key={id} className="grid gap-3">
                  <MessageBubble variant="solid" align="end" animateIn>
                    <MessageBubbleContent className="text-base">
                      {item.question}
                    </MessageBubbleContent>
                  </MessageBubble>
                  <MessageBubble variant="soft" align="start" animateIn>
                    <MessageBubbleContent className="text-base">
                      <Typed text={item.answer} onDone={() => setBusy(false)} />
                    </MessageBubbleContent>
                  </MessageBubble>
                </div>
              );
            })}
          </div>
          <div className="flex min-h-20 flex-wrap items-center gap-2 border-border border-t p-4">
            {left.length ? (
              left.map((item) => (
                <Button
                  key={item.id}
                  variant="outline"
                  aria-disabled={busy}
                  onClick={() => {
                    if (busy) return;
                    setBusy(true);
                    setAsked([...asked, item.id]);
                  }}
                >
                  {item.question}
                </Button>
              ))
            ) : (
              <Button asChild>
                <a href="#contact">{words.contact}</a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
