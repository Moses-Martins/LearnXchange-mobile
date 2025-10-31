import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

interface SignInProps {
  onSuccessfulLogin?: (token: string) => void;
}

export default function SignIn({ onSuccessfulLogin }: SignInProps) {
  const [email, setEmail] = useState('loisbecket@gmail.com');
  const [password, setPassword] = useState('password123');
  const [passwordVisible, setPasswordVisible] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please enter both email and password.');
      return;
    }

    console.log('Attempting to log in with:', email, password);

    if (email === 'loisbecket@gmail.com' && password === 'password123') {
      Alert.alert('Success', 'Logged in successfully!');
      if (onSuccessfulLogin) onSuccessfulLogin('token_abc123');
    } else {
      Alert.alert('Error', 'Invalid credentials.');
    }
  };

  const handleForgotPassword = () => {
    Alert.alert('Forgot Password', 'Redirecting to password reset...');
  };

  return (
    <SafeAreaProvider style={styles.container}>
      {/* This is what ensures your UI stays inside the safe area */}
      <SafeAreaView style={styles.content}>
        {/* Header */}
        <Text style={styles.headerTitle}>Sign in to your Account</Text>
        <Text style={styles.headerSubtitle}>
          Enter your email and password to log in
        </Text>

        {/* Email Input */}
        <Text style={styles.inputLabel}>Email</Text>
        <TextInput
          style={styles.input}
          onChangeText={setEmail}
          value={email}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="Enter your email"
        />

        {/* Password Input */}
        <Text style={styles.inputLabel}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.passwordInput}
            onChangeText={setPassword}
            value={password}
            secureTextEntry={!passwordVisible}
            placeholder="********"
          />
          <TouchableOpacity
            style={styles.eyeIcon}
            onPress={() => setPasswordVisible(!passwordVisible)}
          >
            <Feather
              name={passwordVisible ? 'eye' : 'eye-off'}
              size={20}
              color="#A0A0A0"
            />
          </TouchableOpacity>
        </View>

        {/* Forgot Password */}
        <TouchableOpacity onPress={handleForgotPassword}>
          <Text style={styles.forgotPassword}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Login Button */}
        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          activeOpacity={0.8}
        >
          <Text style={styles.loginButtonText}>Log In</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // For SafeAreaProvider background
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'flex-start',
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
  },
  inputLabel: {
    fontSize: 16,
    color: '#000',
    marginBottom: 8,
    marginTop: 16,
    fontWeight: '500',
  },
  input: {
    height: 50,
    borderColor: '#E8E8E8',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#FAFAFA',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 50,
    borderColor: '#E8E8E8',
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: '#FAFAFA',
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 16,
    fontSize: 16,
    height: '100%',
  },
  eyeIcon: {
    padding: 12,
  },
  forgotPassword: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
    alignSelf: 'flex-end',
    marginTop: 12,
  },
  loginButton: {
    height: 56,
    backgroundColor: '#007AFF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
