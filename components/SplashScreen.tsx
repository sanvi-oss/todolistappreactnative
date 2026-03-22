import React, { useEffect, useRef } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  Easing,
} from 'react-native';

type Props = { onFinish: () => void };

const BG      = '#0F172A';
const PRIMARY = '#4F46E5';
const GLOW    = '#4F46E528';
const MUTED   = '#94A3B8';
const DOT_CLR = '#818CF8';

const SplashScreen = ({ onFinish }: Props) => {
  const containerOpacity = useRef(new Animated.Value(1)).current;
  const logoScale        = useRef(new Animated.Value(0.4)).current;
  const logoOpacity      = useRef(new Animated.Value(0)).current;
  const glowScale        = useRef(new Animated.Value(0.7)).current;
  const glowOpacity      = useRef(new Animated.Value(0)).current;
  const titleY           = useRef(new Animated.Value(28)).current;
  const titleOpacity     = useRef(new Animated.Value(0)).current;
  const taglineOpacity   = useRef(new Animated.Value(0)).current;
  const dot1             = useRef(new Animated.Value(0)).current;
  const dot2             = useRef(new Animated.Value(0)).current;
  const dot3             = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const main = Animated.sequence([
      Animated.delay(120),
      // Logo spring-in + glow appears
      Animated.parallel([
        Animated.spring(logoScale, { toValue: 1, tension: 80, friction: 7, useNativeDriver: true }),
        Animated.timing(logoOpacity, { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.spring(glowScale,  { toValue: 1, tension: 40, friction: 8, useNativeDriver: true }),
        Animated.timing(glowOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ]),
      Animated.delay(80),
      // Title slides up
      Animated.parallel([
        Animated.timing(titleY, { toValue: 0, duration: 380, easing: Easing.out(Easing.quad), useNativeDriver: true }),
        Animated.timing(titleOpacity, { toValue: 1, duration: 380, useNativeDriver: true }),
      ]),
      // Tagline fades
      Animated.timing(taglineOpacity, { toValue: 1, duration: 280, useNativeDriver: true }),
      // Dots stagger in
      Animated.parallel([
        Animated.timing(dot1, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.sequence([
          Animated.delay(100),
          Animated.timing(dot2, { toValue: 1, duration: 200, useNativeDriver: true }),
        ]),
        Animated.sequence([
          Animated.delay(200),
          Animated.timing(dot3, { toValue: 1, duration: 200, useNativeDriver: true }),
        ]),
      ]),
      // Hold
      Animated.delay(820),
      // Fade out
      Animated.timing(containerOpacity, {
        toValue: 0,
        duration: 380,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
    ]);

    // Glow pulse loop (starts after logo appears)
    const glowPulse = Animated.loop(
      Animated.sequence([
        Animated.timing(glowScale, { toValue: 1.18, duration: 1100, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(glowScale, { toValue: 1.0,  duration: 1100, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    const glowTimer = setTimeout(() => glowPulse.start(), 900);

    main.start(() => {
      glowPulse.stop();
      onFinish();
    });

    return () => {
      main.stop();
      glowPulse.stop();
      clearTimeout(glowTimer);
    };
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: containerOpacity }]}>
      {/* Decorative blobs */}
      <View style={styles.blobTR} />
      <View style={styles.blobBL} />

      <View style={styles.content}>
        {/* Glow halo */}
        <Animated.View style={[styles.glow, { opacity: glowOpacity, transform: [{ scale: glowScale }] }]} />

        {/* Logo */}
        <Animated.View style={[styles.logo, { opacity: logoOpacity, transform: [{ scale: logoScale }] }]}>
          <Text style={styles.check}>✓</Text>
        </Animated.View>

        {/* Text */}
        <Animated.View style={[styles.textBlock, { opacity: titleOpacity, transform: [{ translateY: titleY }] }]}>
          <Text style={styles.title}>Todo App</Text>
          <Animated.Text style={[styles.tagline, { opacity: taglineOpacity }]}>
            Stay organized, stay focused.
          </Animated.Text>
        </Animated.View>

        {/* Loading dots */}
        <View style={styles.dotsRow}>
          <Animated.View style={[styles.dot, { opacity: dot1 }]} />
          <Animated.View style={[styles.dot, { opacity: dot2 }]} />
          <Animated.View style={[styles.dot, { opacity: dot3 }]} />
        </View>
      </View>
    </Animated.View>
  );
};

const LOGO_SIZE = 96;
const GLOW_SIZE = 190;

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: BG,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999,
  },
  blobTR: {
    position: 'absolute',
    top: -90, right: -90,
    width: 280, height: 280,
    borderRadius: 140,
    backgroundColor: '#4F46E514',
  },
  blobBL: {
    position: 'absolute',
    bottom: -80, left: -60,
    width: 220, height: 220,
    borderRadius: 110,
    backgroundColor: '#818CF80A',
  },
  content: { alignItems: 'center' },
  glow: {
    position: 'absolute',
    width: GLOW_SIZE, height: GLOW_SIZE,
    borderRadius: GLOW_SIZE / 2,
    backgroundColor: GLOW,
  },
  logo: {
    width: LOGO_SIZE, height: LOGO_SIZE,
    borderRadius: 28,
    backgroundColor: PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: PRIMARY,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.65,
    shadowRadius: 28,
    elevation: 16,
  },
  check: {
    fontSize: 52,
    color: '#FFFFFF',
    fontWeight: '800',
    lineHeight: 62,
  },
  textBlock: { alignItems: 'center', marginTop: 28 },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -0.8,
  },
  tagline: {
    fontSize: 15,
    color: MUTED,
    marginTop: 8,
    letterSpacing: 0.2,
  },
  dotsRow: { flexDirection: 'row', gap: 10, marginTop: 68 },
  dot: {
    width: 8, height: 8,
    borderRadius: 4,
    backgroundColor: DOT_CLR,
  },
});

export default SplashScreen;
