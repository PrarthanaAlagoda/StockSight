
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  Animated,
  StatusBar,
  SafeAreaView,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function WelcomeScreen({ onLogin, onRegister }) {
  const fade = useRef(new Animated.Value(0)).current;
  const float = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fade, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(float, {
          toValue: -4,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(float, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    );

    animation.start();

    return () => animation.stop();
  }, []);

  const features = [
    {
      icon: 'qrcode-scan',
      label: 'Smart Scan',
      
    },
    {
      icon: 'clipboard-check-outline',
      label: 'Inspection',
      
    },
    {
      icon: 'chart-box-outline',
      label: 'Analytics',
      
    },
  ];

  return (
    <ImageBackground
      source={require('../../../assets/stocksight-warehouse-hero.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <LinearGradient
        colors={[
          'rgba(0, 25, 18, 0.35)',
          'rgba(0, 35, 25, 0.10)',
          'rgba(0, 25, 18, 0.55)',
          '#01281D',
        ]}
        locations={[0, 0.35, 0.62, 1]}
        style={styles.overlay}
      >
        <SafeAreaView style={styles.safeArea}>
          <Animated.View
            style={[
              styles.content,
              {
                opacity: fade,
                transform: [{ translateY: float }],
              },
            ]}
          >

            {/* BRAND */}
            <View style={styles.brand}>
              <View style={styles.logoContainer}>
                <MaterialCommunityIcons
                  name="package-variant-closed-check"
                  size={30}
                  color="#8AF5A5"
                />
              </View>

              <Text style={styles.brandName}>
                Stock<Text style={styles.brandGreen}>Sight</Text>
              </Text>

              <Text style={styles.brandSubtitle}>
                SMART WAREHOUSE INSPECTOR
              </Text>
            </View>

            <View style={styles.spacer} />

            {/* WELCOME CONTENT */}
            <View style={styles.welcome}>
              <Text style={styles.welcomeSmall}>
                WELCOME TO
              </Text>

              <Text style={styles.welcomeTitle}>
                StockSight
              </Text>

              <View style={styles.titleAccent} />

              <Text style={styles.description}>
                Your Smart Warehouse Companion.
              </Text>

              <Text style={styles.descriptionSecondary}>
                Smarter inspections. Better inventory control.
              </Text>
            </View>

            {/* FEATURES */}
            <View style={styles.features}>
              {features.map((item) => (
                <View
                  key={item.label}
                  style={styles.feature}
                >
                  <View style={styles.featureIcon}>
                    <MaterialCommunityIcons
                      name={item.icon}
                      size={27}
                      color="#91F5AA"
                    />
                  </View>

                  <Text style={styles.featureTitle}>
                    {item.label}
                  </Text>

                  <Text style={styles.featureDescription}>
                    {item.description}
                  </Text>
                </View>
              ))}
            </View>

            {/* BUTTONS */}
            <View style={styles.buttons}>
              <TouchableOpacity
                activeOpacity={0.85}
                onPress={onLogin}
                style={styles.loginButton}
              >
                <LinearGradient
                  colors={['#A2F5B5', '#70E991']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.loginGradient}
                >
                  <Text style={styles.loginText}>
                    Get Started
                  </Text>

                  <MaterialCommunityIcons
                    name="arrow-right"
                    size={22}
                    color="#063B2C"
                  />
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={onRegister}
                style={styles.registerButton}
              >
                <Text style={styles.registerText}>
                  Create an Account
                </Text>
              </TouchableOpacity>
            </View>

            {/* FOOTER */}
            <View style={styles.footer}>
  <Text style={styles.footerText}>
    SMART  •  SIMPLE  •  SECURE
  </Text>
</View>

          </Animated.View>
        </SafeAreaView>
      </LinearGradient>
    </ImageBackground>
  );
}

// STYLES

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    backgroundColor: '#01281D',
  },

  overlay: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  content: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 15,
    paddingBottom: 15,
    justifyContent: 'space-between',
  },

  // BRAND

  brand: {
    alignItems: 'center',
  },

  logoContainer: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: 'rgba(125, 245, 160, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(150, 255, 180, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  brandName: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -1.2,
  },

  brandGreen: {
    color: '#8AF5A5',
  },

  brandSubtitle: {
    fontSize: 9,
    color: '#D5EBDD',
    fontWeight: '700',
    letterSpacing: 2,
    marginTop: 5,
  },

  spacer: {
    flexGrow: 1,
    minHeight: 20,
  },

  // WELCOME

  welcome: {
    alignItems: 'center',
    marginBottom: 27,
  },

  welcomeSmall: {
    fontSize: 12,
    color: '#A5F3B5',
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 7,
  },

  welcomeTitle: {
    fontSize: 39,
    lineHeight: 46,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -1.3,
    textAlign: 'center',
  },

  titleAccent: {
    width: 58,
    height: 4,
    borderRadius: 5,
    backgroundColor: '#8AF5A5',
    marginTop: 12,
  },

  description: {
    fontSize: 15,
    color: '#FFFFFF',
    fontWeight: '600',
    marginTop: 15,
    textAlign: 'center',
  },

  descriptionSecondary: {
    fontSize: 11,
    color: '#D1E8DA',
    marginTop: 7,
    textAlign: 'center',
    letterSpacing: 0.2,
  },

  // FEATURES

  features: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
    gap: 10,
  },

  feature: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  featureIcon: {
    width: 57,
    height: 57,
    borderRadius: 19,
    backgroundColor: 'rgba(145, 245, 170, 0.13)',
    borderWidth: 1,
    borderColor: 'rgba(165, 255, 190, 0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },

  featureTitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    textAlign: 'center',
  },

  featureDescription: {
    color: '#C4E5D0',
    fontSize: 9,
    marginTop: 4,
    textAlign: 'center',
  },

  // BUTTONS

  buttons: {
    alignItems: 'center',
    gap: 12,
  },

  loginButton: {
    width: '100%',
    height: 56,
    borderRadius: 18,
    overflow: 'hidden',
  },

  loginGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  loginText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#063B2C',
    letterSpacing: 0.3,
  },

  registerButton: {
    width: '100%',
    height: 52,
    borderRadius: 18,
    borderWidth: 1.3,
    borderColor: 'rgba(255,255,255,0.75)',
    backgroundColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  registerText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
    letterSpacing: 0.3,
  },

  // FOOTER

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 7,
    marginTop: 20,
  },

  footerText: {
    color: '#C4E5D0',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
});
