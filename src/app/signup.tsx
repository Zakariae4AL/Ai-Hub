import { useState } from 'react';
import { Text } from 'react-native';
import { Link } from 'expo-router';
import { Lock, Mail, User } from 'lucide-react-native';
import { AuthScreen, Button, Field, styles } from '../components/Auth';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [message, setMessage] = useState('');

  const submit = () => {
    if (!name.trim()) return setMessage('Enter your name.');
    if (!/^\S+@\S+\.\S+$/.test(email)) return setMessage('Enter a valid email.');
    if (password.length < 12) return setMessage('Use at least 12 characters.');
    if (password !== confirm) return setMessage('Passwords do not match.');
    setMessage('Looks good. Real accounts come in Step 6.');
  };

  return (
    <AuthScreen title="Create account" subtitle="All your AI tools in one place">
      <Field icon={User} placeholder="Full name" value={name} onChangeText={setName} />
      <Field icon={Mail} placeholder="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <Field icon={Lock} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry autoCapitalize="none" />
      <Field icon={Lock} placeholder="Confirm password" value={confirm} onChangeText={setConfirm} secureTextEntry autoCapitalize="none" />
      <Button label="Sign up" onPress={submit} />
      <Text style={styles.message}>{message}</Text>
      <Link href="/" style={styles.link}>Already have an account? Sign in</Link>
    </AuthScreen>
  );
}