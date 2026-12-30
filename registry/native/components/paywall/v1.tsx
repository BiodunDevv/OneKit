import type React from 'react';
import { memo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Defs, Line, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { Ionicons } from '../../primitives/named-icon';
import { palette } from '../../styles/colors';

const SPACING = 20;
const ICON_SIZE = 36;
interface Benefits {
  title: string;
  description: string;
  icon: React.ReactNode;
  done?: boolean;
}
const CheckIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 6L9 17L4 12"
      stroke={palette.hex000}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
const LockIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M19 11H5C3.89543 11 3 11.8954 3 13V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V13C21 11.8954 20.1046 11 19 11Z"
      stroke={palette.hexfff}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11"
      stroke={palette.hexfff}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
const BellIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M18 8C18 6.4087 17.3679 4.88258 16.2426 3.75736C15.1174 2.63214 13.5913 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z"
      stroke={palette.hexfff}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21"
      stroke={palette.hexfff}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
const StarIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill={palette.hexfff}
      stroke={palette.hexfff}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
const BENEFITS: Benefits[] = [
  {
    title: 'Get your Focus Diagnosis',
    description: 'You successfully started your journey',
    icon: <CheckIcon />,
    done: true,
  },
  {
    title: 'Today: Improve Your Focus',
    description: 'Block Apps automatically, get your detailed stats and stay on track',
    icon: <LockIcon />,
    done: false,
  },
  {
    title: 'Day 6: See first results',
    description: "We'll send you a notification with a report to see how you improved this week",
    icon: <BellIcon />,
    done: false,
  },
  {
    title: 'Day 7: Trial Ends',
    description: 'Your subscription will start on day 7. Cancel anytime within 24hrs',
    icon: <StarIcon />,
    done: false,
  },
];
interface TimelineItemProps {
  item: Benefits;
  index: number;
  isLast: boolean;
}
const TimelineItem = memo(({ item, index, isLast }: TimelineItemProps) => {
  const LINE_HEIGHT = 26;
  return (
    <View style={styles.timelineItem}>
      <View style={styles.timelineColumn}>
        <View style={[styles.iconContainer, item.done && styles.iconContainerDone]}>
          {item.icon}
        </View>

        {!isLast && (
          <View style={styles.lineContainer}>
            <Svg height={LINE_HEIGHT} width={6}>
              {!item.done && (
                <Defs>
                  <LinearGradient id={`gradient${index}`} x1="0" y1="0" x2="0" y2="1">
                    <Stop offset="0" stopColor={palette.hex4a4a4a} stopOpacity="1" />
                    <Stop offset="0.6" stopColor={palette.hex2a2a2a} stopOpacity="1" />
                    <Stop offset="1" stopColor={palette.hex0a0a0a} stopOpacity="0.5" />
                  </LinearGradient>
                </Defs>
              )}
              <Line
                x1={3}
                y1="0"
                x2={3}
                y2={LINE_HEIGHT}
                stroke={item.done ? palette.hexfff : `url(#gradient${index})`}
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray={item.done ? '0' : '4,8'}
              />
            </Svg>
          </View>
        )}
      </View>

      <View style={styles.contentColumn}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description}>{item.description}</Text>
      </View>
    </View>
  );
});
export const PayV1: React.FunctionComponent & React.FC = memo(
  (): React.ReactNode & React.JSX.Element => {
    return (
      <SafeAreaView style={styles.root}>
        <LinearGradientFill />
        <View style={styles.floatingCancelButton}>
          <Ionicons name="close" size={18} color={palette.hexfff} />
        </View>

        <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
          <Text style={styles.headingTitle}>
            Start your free week and see how it <Text style={styles.boldText}>works</Text> for you
          </Text>

          {BENEFITS.map((item, index) => (
            <TimelineItem
              key={index}
              item={item}
              index={index}
              isLast={index === BENEFITS.length - 1}
            />
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <View style={styles.plan}>
            <View style={styles.planText}>
              <Text style={styles.footerHeadingTopTitle}>Try free for 1 week</Text>
              <Text style={styles.footerHeadingSubTitle}>Share with up to 5 family members</Text>
            </View>
            <View style={styles.price}>
              <Text style={styles.footerHeadingSecondTitle}>$99.99/year</Text>
              <Text style={styles.footerHeadingSubTitle}>$8.33/month</Text>
            </View>
          </View>

          <Pressable accessibilityRole="button" style={styles.footerButtonContainer}>
            <Text style={styles.footerButtonText}>Start your free week</Text>
          </Pressable>

          <View style={styles.footerTextRow}>
            <Ionicons name="checkmark" color={palette.hex8e8e93} size={12} />
            <Text style={styles.footerText}>No payment due now</Text>
          </View>
        </View>
      </SafeAreaView>
    );
  },
);

/** A soft light at the top of the screen. */
const LinearGradientFill = () => (
  <Svg style={styles.glow} width="100%" height="100%">
    <Defs>
      <LinearGradient id="paywall-glow" x1="0" y1="0" x2="0" y2="1">
        <Stop offset="0" stopColor={palette.hex5b8cff} stopOpacity="0.35" />
        <Stop offset="1" stopColor={palette.hex5b8cff} stopOpacity="0" />
      </LinearGradient>
    </Defs>
    <Rect x="0" y="0" width="100%" height="100%" fill="url(#paywall-glow)" />
  </Svg>
);

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: palette.hex0b0b0c },
  glow: { position: 'absolute', top: 0, left: 0, right: 0, height: 240, pointerEvents: 'none' },
  floatingCancelButton: {
    alignSelf: 'flex-end',
    marginTop: 8,
    marginRight: SPACING,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: palette.rgba_255_255_255_0d08,
    justifyContent: 'center',
    alignItems: 'center',
  },
  body: { paddingHorizontal: SPACING, paddingBottom: 12 },
  headingTitle: {
    color: palette.hexfff,
    fontSize: 22,
    lineHeight: 29,
    textAlign: 'center',
    fontWeight: '500',
    letterSpacing: -0.4,
    marginTop: 4,
    marginBottom: 24,
  },
  boldText: { fontWeight: '700' },
  timelineItem: { flexDirection: 'row' },
  timelineColumn: { alignItems: 'center', marginRight: 14, width: ICON_SIZE },
  iconContainer: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: ICON_SIZE / 2,
    backgroundColor: palette.hex1c1c1e,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  iconContainerDone: { backgroundColor: palette.hexfff },
  lineContainer: { flex: 1, alignItems: 'center', marginBottom: 6 },
  contentColumn: { flex: 1, paddingTop: 2, paddingBottom: 14 },
  title: { color: palette.hexfff, fontSize: 15, fontWeight: '600', marginBottom: 3 },
  description: { color: palette.hex8e8e93, fontSize: 12.5, lineHeight: 17 },
  footer: {
    paddingHorizontal: SPACING,
    paddingTop: 14,
    paddingBottom: 8,
    gap: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: palette.rgba_255_255_255_0d12,
  },
  plan: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: palette.hexfff,
    backgroundColor: palette.hex161618,
  },
  planText: { flex: 1, gap: 3 },
  price: { alignItems: 'flex-end', gap: 3 },
  footerHeadingTopTitle: { color: palette.hexfff, fontSize: 14, fontWeight: '600' },
  footerHeadingSecondTitle: { color: palette.hexfff, fontSize: 15, fontWeight: '700' },
  footerHeadingSubTitle: { color: palette.hex8e8e93, fontSize: 11.5 },
  footerButtonContainer: {
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.hexfff,
  },
  footerButtonText: { color: palette.hex000, fontSize: 15, fontWeight: '600' },
  footerTextRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 5 },
  footerText: { color: palette.hex8e8e93, fontSize: 12 },
});
