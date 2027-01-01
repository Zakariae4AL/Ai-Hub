import { AuthScreen, Button } from '../components/Auth';
import { useAuth } from '../context/auth';
import { supabase } from '../lib/supabase';

export default function Home() {
  const { session } = useAuth();

  return (
    <AuthScreen title="You're in" subtitle={session?.user.email ?? ''}>
      <Button label="Sign out" onPress={() => supabase.auth.signOut()} />
    </AuthScreen>
  );
}