import { Suspense, useEffect, useMemo, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaInsetsContext, SafeAreaProvider } from 'react-native-safe-area-context';
import { Uniwind } from 'uniwind';
import { useAutoplay } from './demos/autoplay';
import { DemoContext } from './demos/demo';
import { findEntry } from './demos/registry';
import { ConfettiHost, Toaster } from './kit';

const query = new URLSearchParams(globalThis.location?.search);
const first = query.get('c') ?? 'button';
const theme = query.get('theme') === 'light' ? 'light' : 'dark';
const bare = query.has('bare');
// Set when the phone frame lets the screen run under its status and home bars.
const bars = { top: 54, right: 0, bottom: 32, left: 0 };
const firstEdge = query.has('edge');

function Insets({ edge, children }: { edge: boolean; children: React.ReactNode }) {
  if (!edge) return children;
  return <SafeAreaInsetsContext.Provider value={bars}>{children}</SafeAreaInsetsContext.Provider>;
}

/** What to show. The page around it can ask for another one. */
function useShown() {
  const [shown, setShown] = useState({ slug: first, edge: firstEdge });
  useEffect(() => {
    const listen = (event: MessageEvent) => {
      if (event.origin !== globalThis.location?.origin) return;
      const next: unknown = event.data?.show;
      if (typeof next === 'string') setShown({ slug: next, edge: Boolean(event.data.edge) });
    };
    globalThis.addEventListener?.('message', listen);
    return () => globalThis.removeEventListener?.('message', listen);
  }, []);
  return shown;
}
if (typeof document !== 'undefined') document.documentElement.style.colorScheme = theme;

const pageColours = {
  '--color-primary': '--primary',
  '--color-on-primary': '--primary-foreground',
  '--color-accent': '--ember-via',
  '--color-on-accent': '--ember-foreground',
};

/** Takes the colours of the page this preview sits in. */
function followPage() {
  const page = globalThis.parent;
  if (!page || page === globalThis.window) return;
  const root = page.document.documentElement;
  if (!root.dataset.preset && !root.dataset.surface) return;
  // Read them in this screen's theme, which may not be the page's.
  const probe = page.document.createElement('div');
  Object.assign(probe.dataset, root.dataset);
  probe.className = theme;
  probe.hidden = true;
  page.document.body.append(probe);
  const style = page.getComputedStyle(probe);
  Uniwind.updateCSSVariables(
    theme,
    Object.fromEntries(
      Object.entries(pageColours).map(([to, from]) => [to, style.getPropertyValue(from).trim()]),
    ),
  );
  probe.remove();
}

/** Lets the phone frame paint its status and home bars to match the screen. */
function sendScreenColour() {
  if (typeof document === 'undefined') return;
  const covering = [...document.querySelectorAll('div')].filter((element) => {
    const box = element.getBoundingClientRect();
    return (
      box.top <= 1 &&
      box.width >= innerWidth - 1 &&
      box.height >= innerHeight - 1 &&
      getComputedStyle(element).backgroundColor !== 'rgba(0, 0, 0, 0)'
    );
  });
  const top = covering.at(-1);
  if (!top) return;
  const screen = getComputedStyle(top).backgroundColor;
  globalThis.parent?.postMessage({ screen }, globalThis.location.origin);
}

/** Tells the page around it that there is something to show. */
function Ready() {
  useEffect(() => {
    globalThis.parent?.postMessage('onekit:ready', globalThis.location.origin);
    const late = setTimeout(sendScreenColour, 250);
    return () => clearTimeout(late);
  }, []);
  return null;
}

export function App() {
  const { slug, edge } = useShown();
  const entry = findEntry(slug);
  const [ready, setReady] = useState(false);
  useAutoplay(bare ? '' : slug);
  const layout = entry?.layout;
  const demo = useMemo(() => ({ page: !bare, fill: layout === 'fill' }), [layout]);

  useEffect(() => {
    Uniwind.setTheme(theme);
    followPage();
    setReady(true);
  }, []);

  if (!ready || !entry) return null;
  const { Showcase } = entry;

  if (entry.full)
    return (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <Insets edge={edge}>
            <View key={slug} className="flex-1 bg-background">
              <Suspense>
                <Showcase />
                <Ready />
              </Suspense>
            </View>
          </Insets>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <View key={slug} className="flex-1 bg-background">
          {bare ? null : (
            <View className="items-center px-6 py-2">
              <Text accessibilityRole="header" className="text-base font-semibold text-foreground">
                {entry.title}
              </Text>
            </View>
          )}
          <DemoContext.Provider value={demo}>
            {layout === 'fill' && !bare ? (
              <View className="flex-1 px-4 pb-4 pt-2">
                <Suspense>
                  <Showcase />
                  <Ready />
                </Suspense>
              </View>
            ) : (
              <ScrollView
                testID="screen"
                contentContainerStyle={
                  bare
                    ? { flexGrow: 1, justifyContent: 'center', padding: 16, gap: 16 }
                    : {
                        flexGrow: 1,
                        justifyContent: layout === 'end' ? 'flex-end' : 'center',
                        padding: 16,
                        paddingBottom: 32,
                        gap: 20,
                      }
                }
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              >
                <Suspense>
                  <Showcase />
                  <Ready />
                </Suspense>
              </ScrollView>
            )}
          </DemoContext.Provider>
          <Toaster topInset={12} bottomInset={24} />
          {bare ? null : <ConfettiHost />}
        </View>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
