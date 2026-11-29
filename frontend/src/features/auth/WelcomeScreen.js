
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function WelcomeScreen({ onLogin, onRegister }) {
  const features = [
    { icon: 'qrcode-scan', label: 'Smart Scan' },
    { icon: 'clipboard-check-outline', label: 'Inspection' },
    { icon: 'chart-box-outline', label: 'Analytics' },
  ];

  return (
    <LinearGradient
      colors={['#003D2D', '#00583D', '#003B2D', '#001F19']}
      locations={[0, 0.45, 0.78, 1]}
      style={styles.background}
    >
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="light-content"
      />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>

          {/* BRAND */}
          <View style={styles.brand}>
            <MaterialCommunityIcons
              name="package-variant-closed-check"
              size={48}
              color="#80F49B"
            />

            <Text style={styles.brandName}>
              Stock<Text style={styles.brandGreen}>Sight</Text>
            </Text>

            <Text style={styles.brandSubtitle}>
              Smart Warehouse Inspector
            </Text>
          </View>

          {/* WAREHOUSE AND WORKER */}
          <View style={styles.illustration}>
            <MaterialCommunityIcons
              name="warehouse"
              size={125}
              color="#80F49B"
            />

            <MaterialCommunityIcons
              name="account-hard-hat"
              size={95}
              color="#FFFFFF"
              style={styles.workerIcon}
            />
          </View>

          {/* WELCOME */}
          <View style={styles.welcome}>
            <Text style={styles.welcomeTitle}>
              Welcome to{' \n'}StockSight
            </Text>

            <Text style={styles.description}>
              Your Smart Warehouse Companion.
            </Text>
          </View>

          {/* FEATURES */}
          <View style={styles.features}>
            {features.map((item) => (
              <View key={item.label} style={styles.feature}>
                <View style={styles.featureIconBox}>
                  <MaterialCommunityIcons
                    name={item.icon}
                    size={25}
                    color="#80F49B"
                  />
                </View>

                <Text style={styles.featureText}>
                  {item.label}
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
                colors={['#A1F5B6', '#65E98E']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.loginGradient}
              >
                <Text style={styles.loginText}>
                  Get Started
                </Text>

                <MaterialCommunityIcons
                  name="arrow-right"
                  size={25}
                  color="#06432F"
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
            <Text style={styles.footerText}>SMART</Text>
            <Text style={styles.footerDot}>•</Text>
            <Text style={styles.footerText}>SIMPLE</Text>
            <Text style={styles.footerDot}>•</Text>
            <Text style={styles.footerText}>SECURE</Text>
          </View>

        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  background: {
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

  brandName: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: -1.2,
    marginTop: 5,
  },

  brandGreen: {
    color: '#80F49B',
  },

  brandSubtitle: {
    fontSize: 14,
    color: '#D5EBDD',
    fontWeight: '600',
    marginTop: 5,
  },

  // WAREHOUSE
  illustration: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  workerIcon: {
    marginTop: 5,
  },

  // WELCOME
  welcome: {
    alignItems: 'center',
  },

  welcomeTitle: {
    fontSize: 36,
    lineHeight: 45,
    fontWeight: '900',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: -0.8,
  },

  description: {
    fontSize: 15,
    color: '#DDF2E5',
    fontWeight: '600',
    marginTop: 13,
    textAlign: 'center',
  },

  // FEATURES
  features: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 5,
  },

  feature: {
    flex: 1,
    alignItems: 'center',
  },

  featureIconBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: 'rgba(128, 244, 155, 0.10)',
    borderWidth: 1.5,
    borderColor: 'rgba(128, 244, 155, 0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  featureText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    marginTop: 9,
    textAlign: 'center',
  },

  // BUTTONS
  buttons: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
  },

  loginButton: {
    width: '100%',
    height: 56,
    borderRadius: 30,
    overflow: 'hidden',
  },

  loginGradient: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },

  loginText: {
    fontSize: 17,
    fontWeight: '900',
    color: '#06432F',
    letterSpacing: 0.3,
  },

  registerButton: {
    width: '100%',
    height: 52,
    borderRadius: 30,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.85)',
    backgroundColor: 'rgba(255,255,255,0.04)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  registerText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.2,
  },

  // FOOTER
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
    marginTop: 5,
  },

  footerText: {
    color: '#D5EBDD',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 3,
  },

  footerDot: {
    color: '#A1F5B6',
    fontSize: 12,
  },
});
