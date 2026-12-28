import { type ReactNode, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Toggle } from '../../../../registry/native/components/toggle';
import { Feather } from '../../../../registry/native/primitives/named-icon';
import { palette } from '../../../../registry/native/styles/colors';
import { Showcase } from './stage';

const controls = ['wifi', 'moon', 'mic', 'volume-high'] as const;
const filters = [
  ['star', 'Starred'],
  ['bell', 'Alerts'],
  ['bookmark', 'Saved'],
] as const;

/** A toggle that fills light when on, so the state is clear on the dark screen. */
function Chip({
  icon,
  label,
  name,
  start = false,
  size = 'lg',
  disabled = false,
}: {
  icon?: string;
  label?: string;
  name?: string;
  start?: boolean;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
}) {
  const [on, setOn] = useState(start);
  return (
    <Toggle.Root
      theme="light"
      variant="outline"
      size={size}
      disabled={disabled}
      pressed={on}
      onPressedChange={setOn}
      accessibilityLabel={name ?? label}
      style={{ borderColor: on ? palette.hexf5f7fa : palette.hex2b2a25 }}
    >
      {icon ? (
        <Toggle.Icon>
          <Feather name={icon} size={17} color={on ? palette.hex111111 : palette.hexf6f3ec} />
        </Toggle.Icon>
      ) : null}
      {label ? <Toggle.Label>{label}</Toggle.Label> : null}
    </Toggle.Root>
  );
}

function Card({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.note}>{note}</Text>
      <View style={styles.row}>{children}</View>
    </View>
  );
}

export default function ToggleScreen() {
  return (
    <Showcase>
      <View style={styles.page}>
        <Card title="Quick controls" note="Tap to switch each one.">
          {controls.map((name) => (
            <Chip key={name} icon={name} name={name} start={name === 'wifi'} />
          ))}
        </Card>
        <Card title="Show only" note="Icon and label together.">
          {filters.map(([icon, label]) => (
            <Chip key={label} icon={icon} label={label} start={label === 'Starred'} />
          ))}
        </Card>
        <Card title="Sizes" note="Small, medium and large.">
          {(['sm', 'md', 'lg'] as const).map((size) => (
            <Chip key={size} size={size} label={size.toUpperCase()} start={size === 'md'} />
          ))}
          <Chip size="md" label="Off" disabled />
        </Card>
      </View>
    </Showcase>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, justifyContent: 'center', padding: 20, gap: 14 },
  card: {
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: palette.hex2b2a25,
  },
  title: { color: palette.hexf6f3ec, fontSize: 16, fontWeight: '600' },
  note: { color: palette.hex9a958a, fontSize: 13, marginTop: 2, marginBottom: 14 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
});
