import { Children, createContext, type ReactNode, useContext } from 'react';
import { Text, View } from 'react-native';

/** How the screen wants its examples drawn. */
export const DemoContext = createContext<{
  /** On a phone screen, not a card picture: no frame around the example. */
  page?: boolean;
  fill?: boolean;
} | null>(null);

export function DemoSection({
  title,
  className = '',
  children,
}: {
  title?: string;
  className?: string;
  children: ReactNode;
}) {
  const demo = useContext(DemoContext);

  return (
    <View className={demo?.fill ? 'flex-1 gap-2' : 'gap-2'}>
      {title ? (
        <Text
          accessibilityRole="header"
          className={
            demo?.page
              ? 'text-xs font-semibold uppercase tracking-wider text-muted'
              : 'text-sm font-semibold text-foreground'
          }
        >
          {title}
        </Text>
      ) : null}
      <View
        testID="demo-card"
        className={`gap-4 ${demo?.page ? '' : 'rounded-2xl border border-border bg-surface p-4'} ${demo?.fill ? 'flex-1' : ''} ${className}`}
      >
        {children}
      </View>
    </View>
  );
}

/** Small controls side by side on a card, and large, one above the other, on a phone screen. */
export function DemoSmall({ scale = 2.2, children }: { scale?: number; children: ReactNode }) {
  const demo = useContext(DemoContext);

  if (!demo?.page)
    return <View className="flex-row items-center justify-center gap-3">{children}</View>;

  return (
    <View className="items-center gap-8">
      {Children.map(children, (child) => (
        <View className="items-center justify-center" style={{ height: 44 * scale }}>
          <View style={{ transform: [{ scale }] }}>{child}</View>
        </View>
      ))}
    </View>
  );
}

export function DemoStatus({ children }: { children: string }) {
  return (
    <Text accessibilityLiveRegion="polite" className="text-sm leading-5 text-muted">
      {children}
    </Text>
  );
}
