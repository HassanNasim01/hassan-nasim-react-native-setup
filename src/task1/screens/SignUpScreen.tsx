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

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

export default function SignUpScreen({ navigation }: Props) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignUp = () => {
    if (
      !fullName.trim() ||
      !phone.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      Alert.alert('Missing Fields', 'Please fill in all fields.');
      return;
    }

    Alert.alert(
      'Account Created',
      `Welcome, ${fullName.trim()}! You can now sign in.`,
      [{ text: 'OK', onPress: () => navigation.navigate('SignIn') }],
    );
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
            badge="SIGN UP"
          />

          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>
            Fill in your details below to register.
          </Text>

          <View style={styles.card}>
            <AppInput
              label="Full Name"
              placeholder="Hassan Nasim"
              value={fullName}
              onChangeText={setFullName}
              autoCapitalize="words"
              style={styles.inputSpacing}
            />
            <AppInput
              label="Phone Number"
              placeholder="0300 1234567"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
              style={styles.inputSpacing}
            />
            <AppInput
              label="E-mail Address"
              placeholder="name@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              style={styles.inputSpacing}
            />
            <AppInput
              label="Password"
              placeholder="Create a strong password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={true}
              style={styles.passwordSpacing}
            />

            <AppButton
              title="Sign Up"
              variant="primary"
              onPress={handleSignUp}
            />
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('SignIn')}>
              <Text style={styles.footerLink}>Log In</Text>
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
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#161B22',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#26303D',
    padding: 20,
  },
  inputSpacing: {
    marginBottom: 16,
  },
  passwordSpacing: {
    marginBottom: 24,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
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