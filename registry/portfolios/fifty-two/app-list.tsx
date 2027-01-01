import { itemOf } from '../shared/paths';
import { enter, Rise } from '../shared/rise';
import { Scene } from '../shared/scene';
import { page } from './header';
import type { PageProps } from './hero';

export function AppList({ content, base, link: Link }: PageProps) {
  const { apps, words } = content;
  return (
    <div className={`${page} pt-14 pb-28 sm:pt-20 lg:pb-40`}>
      <h1
        className={`${enter} text-balance font-semibold text-5xl leading-[0.98] tracking-[-0.04em] sm:text-8xl`}
      >
        {words.appsTitle}
      </h1>
      <p
        className={`${enter} mt-6 mb-14 max-w-lg text-pretty text-lg text-muted-foreground delay-100`}
      >
        {words.appsAbout}
      </p>
      <ul className="grid gap-x-6 gap-y-12 md:grid-cols-2">
        {apps.map((item, index) => (
          <li key={item.slug}>
            <Rise delay={index % 2 ? 90 : 0}>
              <div className="group relative">
                <div
                  data-part="picture"
                  className="aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-square"
                >
                  <Scene photo={item.photo}>
                    <span className="block w-[44%] transition-[translate] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2.5 motion-reduce:transition-none">
                      {item.screen}
                    </span>
                  </Scene>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-6">
                  <h2 className="font-semibold text-3xl tracking-[-0.03em]">
                    <Link
                      href={itemOf(base, 'apps', item.slug)}
                      className="outline-none after:absolute after:inset-0 after:rounded-[2rem] focus-visible:after:outline-2 focus-visible:after:outline-ring focus-visible:after:outline-offset-4"
                    >
                      {item.name}
                    </Link>
                  </h2>
                  <p className="text-muted-foreground">{item.kind}</p>
                </div>
                <p className="mt-2 text-pretty text-lg text-muted-foreground">{item.line}</p>
              </div>
            </Rise>
          </li>
        ))}
      </ul>
    </div>
  );
}
