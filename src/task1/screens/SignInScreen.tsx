import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import AuthHeader from '../components/AuthHeader';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';

type Props = NativeStackScreenProps<RootStackParamList, 'SignIn'>;

export default function SignInScreen({ navigation }: Props) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!identifier.trim() || !password.trim()) {
      Alert.alert(
        'Missing Fields',
        'Please enter your email/phone number and password.',
      );
      return;
    }
    Alert.alert('Sign In', `Logged in as ${identifier.trim()}`);
  };

  const handleFacebookLogin = () => {
    Alert.alert('Facebook Login', 'Login with Facebook pressed.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled">
          <AuthHeader
            onBackPress={() => navigation.goBack()}
            badge="SIGN IN"
          />

          <Text style={styles.title}>Welcome back</Text>
          <Text style={styles.subtitle}>
            Enter your email or phone number to sign in.
          </Text>

          <View style={styles.card}>
            <AppInput
              label="E-mail or Phone Number"
              placeholder="name@example.com"
              value={identifier}
              onChangeText={setIdentifier}
              keyboardType="email-address"
              style={styles.inputSpacing}
            />
            <AppInput
              label="Password"
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={true}
              style={styles.passwordSpacing}
            />

            <AppButton
              title="Log In"
              variant="primary"
              onPress={handleLogin}
            />

            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text style={styles.orText}>OR</Text>
              <View style={styles.dividerLine} />
            </View>

            <AppButton
              title="Login with Facebook"
              variant="facebook"
              onPress={handleFacebookLogin}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don&apos;t have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
              <Text style={styles.footerLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0E1117',
  },
  flex: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#F1F5F9',
    marginTop: 18,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 28,
  },
  card: {
    backgroundColor: '#161B22',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#26303D',
    padding: 20,
  },
  inputSpacing: {
    marginBottom: 18,
  },
  passwordSpacing: {
    marginBottom: 24,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#26303D',
  },
  orText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginHorizontal: 14,
    letterSpacing: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
    color: '#94A3B8',
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2DD4BF',
  },
});