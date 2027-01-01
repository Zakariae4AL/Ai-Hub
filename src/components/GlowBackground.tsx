import { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, View, ViewStyle } from 'react-native';
import Svg, { Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import { colors } from '../theme/colors';

type BlobProps = { id: string; color: string; position: ViewStyle; move: number };

function Blob({ id, color, position, move }: BlobProps) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const to = (value: number) =>
      Animated.timing(progress, {
        toValue: value,
        duration: 6000,
        useNativeDriver: Platform.OS !== 'web',
      });
    const loop = Animated.loop(Animated.sequence([to(1), to(0)]));
    loop.start();
    return () => loop.stop();
  }, [progress]);

  const shift = progress.interpolate({ inputRange: [0, 1], outputRange: [0, move] });
  const scale = progress.interpolate({ inputRange: [0, 1], outputRange: [1, 1.2] });

  return (
    <Animated.View
      style={[styles.blob, position, { transform: [{ translateX: shift }, { translateY: shift }, { scale }] }]}>
      <Svg width="100%" height="100%">
        <Defs>
          <RadialGradient id={id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={color} stopOpacity={0.8} />
            <Stop offset="1" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </Animated.View>
  );
}

export default function GlowBackground() {
  return (
    <View style={styles.container}>
      <Blob id="glowTop" color={colors.glow} position={{ top: -200, left: -200 }} move={80} />
      <Blob id="glowBottom" color={colors.primary} position={{ bottom: -200, right: -200 }} move={-80} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { ...StyleSheet.absoluteFill, overflow: 'hidden', pointerEvents: 'none' },
  blob: { position: 'absolute', width: 500, height: 500 },
});