import { useState } from 'react';
import { Text } from 'react-native';
import { Link } from 'expo-router';
import { Lock, Mail } from 'lucide-react-native';
import { AuthScreen, Button, Field, styles } from '../components/Auth';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const submit = () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMessage('Enter a valid email.');
    if (!password) return setMessage('Enter your password.');
    setMessage('Looks good. Real sign in comes in Step 6.');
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