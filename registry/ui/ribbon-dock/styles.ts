import { EASE_OUT_CSS } from '@/lib/ease';

export const styles = `
.ribbon-dock {
  container-type: inline-size;
  width: 100%;
  aspect-ratio: 100 / 35;
  color: var(--primary-foreground);
  --surface: var(--primary);
  --edge: transparent;
  direction: ltr;
  --ribbon-ease: ${EASE_OUT_CSS};
  --slide: 300ms cubic-bezier(0.3, 0.55, 0.3, 1);
  --word-from: translateY(55%) scale(.92);
  -webkit-tap-highlight-color: transparent;
}
.ribbon-dock[data-tone=card] {
  color: var(--foreground);
  --surface: var(--card);
  --edge: var(--border);
}
.ribbon-surface {
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
.ribbon-bar { height: 18cqw; pointer-events: auto; }
.ribbon-dock[data-open=true] { pointer-events: auto; }
.ribbon-dock button { cursor: pointer; touch-action: manipulation; }
.ribbon-dock button:focus-visible { outline: 2px solid currentColor; outline-offset: -3px; }
.ribbon-bar button {
  left: 0;
  padding-left: 7.2cqw;
  transition: transform var(--slide);
}
.ribbon-options button:focus-visible {
  outline-offset: 1px;
}
.ribbon-bar button:focus-visible { border-radius: 999px; }
.ribbon-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 6.6cqw;
  height: 6.6cqw;
  font-size: 5.6cqw;
  line-height: 1;
  pointer-events: none;
  transition: transform var(--slide), scale 160ms var(--ribbon-ease);
}
.ribbon-icon > :is(svg, img) { width: 100%; height: 100%; object-fit: contain; overflow: visible; }
.ribbon-bar button:active .ribbon-icon { scale: .88; }
.ribbon-bar .ribbon-name {
  max-width: 17cqw;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  margin-left: 2.5cqw;
  font-size: 4.1cqw;
  font-weight: 500;
  letter-spacing: -.02em;
  pointer-events: none;
  opacity: 0;
  transform: translateY(30%);
  filter: blur(4px);
  transition: opacity 140ms ease, transform 220ms ease, filter 175ms ease;
}
.ribbon-bar [data-open=true] .ribbon-name {
  opacity: 1;
  transform: none;
  filter: none;
  transition: opacity 220ms ease 50ms, transform var(--slide) 40ms, filter var(--slide) 40ms;
}
.ribbon-dock[data-open=false] .ribbon-icon { transform: translateX(2cqw); }
.ribbon-bubble {
  width: 60%;
  height: 11cqw;
  padding: 1.2cqw;
}

.ribbon-paint { padding: inherit; }
.ribbon-options {
  font-size: 3.8cqw;
  font-weight: 500;
  letter-spacing: -.015em;
}
.ribbon-word {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  padding-inline: 1cqw;
  place-items: center;
  position: relative;
}
.ribbon-line { grid-area: 1 / 1; max-width: 100%; }
.ribbon-line > span {
  display: block;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  opacity: 0;
  filter: blur(4px);
  transform: var(--word-from);
  transition: opacity 90ms ease-out, filter 90ms ease-out, transform 160ms ease-out;
}
.ribbon-options[data-ready=false] .ribbon-line > span { transition-delay: 0ms !important; }
.ribbon-options[data-ready=true] .ribbon-line > span {
  opacity: 1;
  filter: none;
  transform: none;
  transition: transform 420ms var(--ribbon-ease), filter 260ms ease-out, opacity 200ms ease-out;
}
@starting-style {
  .ribbon-options[data-ready=true] .ribbon-line > span {
    opacity: 0;
    filter: blur(4px);
    transform: var(--word-from);
  }
}
.ribbon-options button::before {
  content: '';
  position: absolute;
  inset: 0 .4cqw;
  border-radius: inherit;
  opacity: 0;
  background: currentColor;
  transition: opacity 160ms ease-out;
}
@media (hover:hover) and (pointer:fine) {
  .ribbon-options button[aria-pressed=false]:hover::before { opacity: .08; }
}
.ribbon-icon {position:relative}
.ribbon-fill {position:absolute;inset:0;opacity:0;transform:scale(.88);transition:opacity 175ms ease,transform 260ms var(--ribbon-ease)}
[data-open=true]>.ribbon-icon .ribbon-fill {opacity:1;transform:none}
.ribbon-word {opacity:.69;transition:opacity 310ms ease,scale 440ms cubic-bezier(.22,.7,.22,1),font-weight 340ms ease}
.ribbon-word[data-selected=true] {opacity:1;scale:1.09;font-weight:700}
.ribbon-indicator {position:absolute;inset:0 auto 0 0;width:33.333333%;pointer-events:none}
.ribbon-grain {position:absolute;left:50%;top:calc(50% + 3.6cqw);translate:-50% -50%;display:flex;align-items:center;gap:.52cqw}
.ribbon-dock[data-vertical=true] .ribbon-grain {left:calc(50% + 3.55cqw);top:50%;rotate:-90deg}
.ribbon-grain i {border-radius:50%;background:currentColor}
@media(prefers-reduced-motion:no-preference){
  .ribbon-dock[data-open=true] .ribbon-grain i {animation:ribbon-glint 2.85s ease-in-out infinite}
}
@keyframes ribbon-glint {0%,100%{opacity:.52}36%{opacity:1}76%{opacity:.52}}
.ribbon-dock[data-vertical=true] {
  width: 100cqw;
  aspect-ratio: 100 / 47;
  transform: rotate(90deg);
  --word-from: translateX(-.7em) scale(.92);
}
.ribbon-dock[data-vertical=true] .ribbon-bar button { padding: 0; justify-content: center; }
.ribbon-dock[data-vertical=true] .ribbon-icon { transform: rotate(-90deg); }
.ribbon-dock[data-vertical=true] .ribbon-bar [data-open=true] .ribbon-icon { transform: translateX(-2.65cqw) rotate(-90deg); }
.ribbon-dock[data-vertical=true] .ribbon-bar .ribbon-name {
  position: absolute;
  margin: 0;
  max-width: 16cqw;
  font-size: 3.6cqw;
  transform: translateX(5.5cqw) rotate(-90deg);
}
.ribbon-dock[data-vertical=true] .ribbon-bar [data-open=true] .ribbon-name {
  transform: translateX(3.8cqw) rotate(-90deg);
}
.ribbon-dock[data-vertical=true] .ribbon-bubble {
  top: 2.5cqw;
  width: 34%;
  height: 20.5cqw;
  padding: 1.25cqw .5cqw;
}
.ribbon-dock[data-vertical=true] .ribbon-options button::before { inset: 0 1.5cqw; }
.ribbon-dock[data-vertical=true] .ribbon-options button::after {
  content: '';
  position: absolute;
  inset: -2.5cqw 0;
}
.ribbon-dock[data-vertical=true] .ribbon-options button:first-child::after { left: -2.5cqw; }
.ribbon-dock[data-vertical=true] .ribbon-options button:last-child::after { right: -2.5cqw; }
.ribbon-dock[data-vertical=true] .ribbon-word {
  width: 18cqw;
  justify-self: center;
  padding: 0;
  transform: rotate(-90deg);
}
.ribbon-dock[data-vertical=true] .ribbon-options { font-size: max(11px, 3.7cqw); }
@media (prefers-reduced-motion: reduce) {
  .ribbon-dock *, .ribbon-dock *::before, .ribbon-dock *::after {
    transition-property: opacity !important;
    transition-delay: 0ms !important;
  }
  .ribbon-line > span { filter: none; transform: none; }
  .ribbon-bar button:active .ribbon-icon { scale: none; }
}
`;
