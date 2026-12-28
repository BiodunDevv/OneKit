import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useCSSVariable } from 'uniwind';
import { SymbolView } from '../../../registry/native/primitives/named-icon';
import { applyKeypadKey, Keypad, KeypadDelete, KeypadKey, KeypadRow } from '../kit';
import { DemoSection } from './demo';

const PIN = 4;
const tabular = { fontVariant: ['tabular-nums' as const] };

function Action({
  label,
  disabled,
  onPress,
}: {
  label: string;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={`h-14 items-center justify-center rounded-full ${disabled ? 'bg-surface' : 'bg-primary active:opacity-80'}`}
    >
      <Text className={`text-base font-semibold ${disabled ? 'text-muted' : 'text-on-primary'}`}>
        {label}
      </Text>
    </Pressable>
  );
}

/** Sending money: the number is the whole screen. */
function AmountDemo() {
  const [amount, setAmount] = useState('');
  const [sent, setSent] = useState(false);
  const change = (next: (value: string) => string) => {
    setSent(false);
    setAmount(next);
  };
  return (
    <View className="gap-4">
      <View className="flex-row items-center gap-3 rounded-2xl bg-surface p-3">
        <View className="size-11 items-center justify-center rounded-full bg-primary">
          <Text className="font-semibold text-on-primary">AO</Text>
        </View>
        <View className="flex-1">
          <Text className="text-base font-semibold text-foreground">Ada Obi</Text>
          <Text className="text-sm text-muted">Send money</Text>
        </View>
      </View>
      <View className="items-center gap-1 py-4">
        <Text
          accessibilityLiveRegion="polite"
          numberOfLines={1}
          className={`text-6xl font-bold ${amount ? 'text-foreground' : 'text-muted'}`}
          style={tabular}
        >
          ${amount || '0'}
        </Text>
        <Text className="text-sm text-muted">{sent ? 'Sent' : 'No fee'}</Text>
      </View>
      <View className="flex-row justify-center gap-2">
        {['10', '25', '50', '100'].map((value) => (
          <Pressable
            key={value}
            accessibilityRole="button"
            onPress={() => change(() => value)}
            className={`rounded-full border px-4 py-2 ${amount === value ? 'border-primary bg-primary' : 'border-border'}`}
          >
            <Text
              className={`text-sm font-medium ${amount === value ? 'text-on-primary' : 'text-foreground'}`}
            >
              ${value}
            </Text>
          </Pressable>
        ))}
      </View>
      <Keypad
        onKeyPress={(key) => change((value) => applyKeypadKey(value, key))}
        onDeleteLongPress={() => change(() => '')}
      />
      <Action
        label={amount ? `Send $${amount}` : 'Enter an amount'}
        disabled={!Number(amount)}
        onPress={() => {
          setSent(true);
          setAmount('');
        }}
      />
    </View>
  );
}

/** Unlocking: round keys, filling dots and a clear answer. The demo code is 1234. */
function PasscodeDemo() {
  const [code, setCode] = useState('');
  const foreground = useCSSVariable('--color-foreground') as string;
  const full = code.length === PIN;
  const right = code === '1234';

  useEffect(() => {
    if (!full) return;
    const late = setTimeout(() => setCode(''), 1400);
    return () => clearTimeout(late);
  }, [full]);

  return (
    <View className="items-center gap-7">
      <View className="items-center gap-3">
        <View className="size-16 items-center justify-center rounded-full bg-surface">
          <SymbolView
            name={full && right ? 'checkmark' : 'lock.fill'}
            size={28}
            tintColor={foreground}
          />
        </View>
        <Text accessibilityRole="header" className="text-xl font-semibold text-foreground">
          Enter passcode
        </Text>
        <Text accessibilityLiveRegion="polite" className="text-sm text-muted">
          {full ? (right ? 'Unlocked' : 'Wrong passcode. Try again.') : 'Try 1234'}
        </Text>
      </View>
      <View
        className="flex-row gap-5"
        accessible
        accessibilityLabel={`${code.length} of ${PIN} digits entered`}
      >
        {Array.from({ length: PIN }, (_, i) => (
          <View
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed slots
            key={i}
            className={`size-4 rounded-full border-2 ${i < code.length ? 'border-primary bg-primary' : 'border-border'}`}
          />
        ))}
      </View>
      <Keypad
        variant="circle"
        layout="pin"
        showDelete={code.length > 0}
        onKeyPress={(key) =>
          setCode((c) => (key === 'delete' ? c.slice(0, -1) : c.length < PIN ? c + key : c))
        }
      />
    </View>
  );
}

/** Built key by key: a "00" key, and clear and add under the pad. */
function ComposedDemo() {
  const [amount, setAmount] = useState('');
  const [total, setTotal] = useState(0);
  const press = (key: string) =>
    setAmount((a) =>
      key === '00'
        ? applyKeypadKey(applyKeypadKey(a, '0', { decimals: 0 }), '0', { decimals: 0 })
        : applyKeypadKey(a, key, { decimals: 0 }),
    );
  return (
    <View className="gap-4">
      <View className="rounded-3xl bg-surface p-5">
        <Text className="text-sm text-muted">Score</Text>
        <Text className="text-4xl font-bold text-foreground" style={tabular}>
          {total} pts
        </Text>
      </View>
      <Text
        accessibilityLiveRegion="polite"
        className={`py-2 text-center text-4xl font-semibold ${amount ? 'text-foreground' : 'text-muted'}`}
        style={tabular}
      >
        +{amount || '0'}
      </Text>
      <Keypad onKeyPress={press}>
        {[
          ['1', '2', '3'],
          ['4', '5', '6'],
          ['7', '8', '9'],
        ].map((row) => (
          <KeypadRow key={row[0]}>
            {row.map((d) => (
              <KeypadKey key={d} value={d} />
            ))}
          </KeypadRow>
        ))}
        <KeypadRow>
          <KeypadKey value="00" accessibilityLabel="Double zero" />
          <KeypadKey value="0" />
          <KeypadDelete onLongPress={() => setAmount('')} />
        </KeypadRow>
      </Keypad>
      <Action
        label={amount ? `Add ${amount} ${amount === '1' ? 'point' : 'points'}` : 'Enter points'}
        disabled={!Number(amount)}
        onPress={() => {
          setTotal((sum) => sum + Number(amount));
          setAmount('');
        }}
      />
    </View>
  );
}

export function KeypadShowcase() {
  return (
    <DemoSection>
      <AmountDemo />
    </DemoSection>
  );
}

export function PasscodeShowcase() {
  return (
    <DemoSection>
      <PasscodeDemo />
    </DemoSection>
  );
}

export function ComposedKeypadShowcase() {
  return (
    <DemoSection>
      <ComposedDemo />
    </DemoSection>
  );
}
