import { View, type ViewProps } from 'react-native';
import { useReducedMotionPreference } from '../../hooks/use-reduced-motion';
import { CascadeText } from '../../primitives/cascade-text';

export type TextCascadeProps = Omit<ViewProps, 'children'> & {
  text: string;
  className?: string;
  disableAnimation?: boolean;
};

export function TextCascade({
  text,
  className = '',
  disableAnimation = false,
  accessibilityLabel,
  ...props
}: TextCascadeProps) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <View
      {...props}
      accessible
      accessibilityRole="text"
      accessibilityLabel={accessibilityLabel ?? text}
      style={[{ alignSelf: 'flex-start' }, props.style]}
    >
      <CascadeText
        textKey={text}
        text={text}
        className={className}
        reduce={reducedMotion || disableAnimation}
      />
    </View>
  );
}
