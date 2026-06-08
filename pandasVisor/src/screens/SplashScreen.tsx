import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Animated,
  StatusBar,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import PandaFace from "../components/PandaFace";

type Nav = NativeStackNavigationProp<RootStackParamList>;

const { width, height } = Dimensions.get("window");

export default function SplashScreen() {
  const navigation = useNavigation<Nav>();

  // Logo animations
  const logoScale = useRef(new Animated.Value(0)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;

  // Dots pulse animations
  const dot1Opacity = useRef(new Animated.Value(0.3)).current;
  const dot2Opacity = useRef(new Animated.Value(0.3)).current;
  const dot3Opacity = useRef(new Animated.Value(0.3)).current;

  const dot1Scale = useRef(new Animated.Value(1)).current;
  const dot2Scale = useRef(new Animated.Value(1)).current;
  const dot3Scale = useRef(new Animated.Value(1)).current;

  // Content fade in
  const contentOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Logo scale + fade in
    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        tension: 60,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Content fade in with slight delay
    Animated.timing(contentOpacity, {
      toValue: 1,
      duration: 700,
      delay: 400,
      useNativeDriver: true,
    }).start();

    // Dots pulsing animations with different delays
    const createDotPulse = (
      opacityAnim: Animated.Value,
      scaleAnim: Animated.Value,
      delay: number
    ) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(opacityAnim, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
              toValue: 1.4,
              duration: 400,
              useNativeDriver: true,
            }),
          ]),
          Animated.parallel([
            Animated.timing(opacityAnim, {
              toValue: 0.3,
              duration: 400,
              useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
              toValue: 1,
              duration: 400,
              useNativeDriver: true,
            }),
          ]),
          Animated.delay(600 - delay),
        ])
      );

    const pulse1 = createDotPulse(dot1Opacity, dot1Scale, 0);
    const pulse2 = createDotPulse(dot2Opacity, dot2Scale, 266);
    const pulse3 = createDotPulse(dot3Opacity, dot3Scale, 533);

    pulse1.start();
    pulse2.start();
    pulse3.start();

    // Navigate to Login after 2800ms
    const timer = setTimeout(() => {
      navigation.replace("Login");
    }, 2800);

    return () => {
      clearTimeout(timer);
      pulse1.stop();
      pulse2.stop();
      pulse3.stop();
    };
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#1B4332" barStyle="light-content" />

      {/* Decorative circles */}
      <View style={styles.circleTopRight} />
      <View style={styles.circleBottomLeft} />

      {/* Logo */}
      <Animated.View
        style={[
          styles.logoWrapper,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }],
          },
        ]}
      >
        <View style={styles.logoRing}>
          <View style={styles.logoCircle}>
            <PandaFace size={80} />
          </View>
        </View>
      </Animated.View>

      {/* Text content */}
      <Animated.View style={[styles.textContainer, { opacity: contentOpacity }]}>
        {/* Title */}
        <View style={styles.titleRow}>
          <Text style={styles.titlePandas}>Pandas</Text>
          <Text style={styles.titleVision}>Vision</Text>
        </View>

        {/* Subtitle */}
        <Text style={styles.subtitle}>LISTAINTELIGENTE</Text>

        {/* Description */}
        <Text style={styles.description}>
          Conferência de compras por imagem
        </Text>
      </Animated.View>

      {/* Animated dots */}
      <View style={styles.dotsContainer}>
        <Animated.View
          style={[
            styles.dot,
            {
              opacity: dot1Opacity,
              transform: [{ scale: dot1Scale }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.dot,
            {
              opacity: dot2Opacity,
              transform: [{ scale: dot2Scale }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.dot,
            {
              opacity: dot3Opacity,
              transform: [{ scale: dot3Scale }],
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1B4332",
    alignItems: "center",
    justifyContent: "center",
  },

  // Decorative background circles
  circleTopRight: {
    position: "absolute",
    top: -60,
    right: -60,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(45, 122, 79, 0.20)",
  },
  circleBottomLeft: {
    position: "absolute",
    bottom: -80,
    left: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "rgba(45, 122, 79, 0.20)",
  },

  // Logo
  logoWrapper: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 32,
  },
  logoRing: {
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 3,
    borderColor: "rgba(116, 198, 157, 0.5)",
    alignItems: "center",
    justifyContent: "center",
    padding: 6,
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255, 255, 255, 0.10)",
    alignItems: "center",
    justifyContent: "center",
  },

  // Text
  textContainer: {
    alignItems: "center",
    paddingHorizontal: 24,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 8,
  },
  titlePandas: {
    fontSize: 36,
    fontWeight: "700",
    fontFamily: "System",
    color: "#FFFFFF",
    letterSpacing: 1,
  },
  titleVision: {
    fontSize: 36,
    fontWeight: "700",
    fontFamily: "System",
    color: "#74C69D",
    letterSpacing: 1,
    marginLeft: 6,
  },
  subtitle: {
    fontSize: 11,
    fontWeight: "700",
    fontFamily: "System",
    color: "#74C69D",
    letterSpacing: 6,
    textTransform: "uppercase",
    marginBottom: 16,
  },
  description: {
    fontSize: 13,
    fontFamily: "System",
    fontWeight: "400",
    color: "rgba(255, 255, 255, 0.32)",
    letterSpacing: 0.3,
    textAlign: "center",
  },

  // Dots
  dotsContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 56,
    gap: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#74C69D",
  },
});
