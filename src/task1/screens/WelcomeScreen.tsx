import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import AppButton from '../components/AppButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Welcome'>;

export default function WelcomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.accentBar} />

        <View style={styles.hero}>
          <View style={styles.logoBox}>
            <Text style={styles.logoText}>HN</Text>
          </View>

          <Text style={styles.kicker}>GET STARTED</Text>
          <Text style={styles.title}>Your new app,{'\n'}ready to launch.</Text>
          <Text style={styles.subtitle}>
            Sign in to your account or create a new profile in seconds.
          </Text>
        </View>

        <View style={styles.actionCard}>
          <AppButton
            title="Log In"
            variant="primary"
            onPress={() => navigation.navigate('SignIn')}
            style={styles.loginButton}
          />
          <AppButton
            title="Sign Up"
            variant="outline"
            onPress={() => navigation.navigate('SignUp')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0E1117',
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 28,
  },
  accentBar: {
    width: 48,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#14B8A6',
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
  },
  logoBox: {
    width: 68,
    height: 68,
    borderRadius: 18,
    backgroundColor: '#161B22',
    borderWidth: 1.5,
    borderColor: '#14B8A6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 28,
  },
  logoText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2DD4BF',
    letterSpacing: 1.5,
  },
  kicker: {
    fontSize: 12,
    fontWeight: '700',
    color: '#14B8A6',
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#F1F5F9',
    lineHeight: 40,
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 15,
    color: '#94A3B8',
    lineHeight: 22,
    maxWidth: 300,
  },
  actionCard: {
    backgroundColor: '#161B22',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#26303D',
    padding: 20,
  },
  loginButton: {
    marginBottom: 12,
  },
});