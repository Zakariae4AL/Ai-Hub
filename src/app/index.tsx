import { useState } from 'react';
import { Text } from 'react-native';
import { Link } from 'expo-router';
import { Lock, Mail } from 'lucide-react-native';
import { AuthScreen, Button, Field, styles } from '../components/Auth';
import { supabase } from '../lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const submit = async () => {
    if (!email || !password) return setMessage('Enter your email and password.');
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) setMessage('Could not sign in. Check your details and confirm your email.');
  };

  return (
    <AuthScreen title="Welcome back" subtitle="Sign in to your AI workspace">
      <Field icon={Mail} placeholder="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <Field icon={Lock} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" />
      <Button label="Sign in" onPress={submit} />
      <Text style={styles.message}>{message}</Text>
      <Link href="/signup" style={styles.link}>New here? Create account</Link>
    </AuthScreen>
  );
}