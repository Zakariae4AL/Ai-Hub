import { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LucideIcon, Network } from 'lucide-react-native';
import { colors } from '../theme/colors';
import GlowBackground from './GlowBackground';

export function AuthScreen({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <View style={styles.screen}>
      <GlowBackground />
      <SafeAreaView style={styles.flex}>
        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            <View style={styles.logo}><Network color={colors.text} size={34} strokeWidth={1.6} /></View>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.subtitle}>{subtitle}</Text>
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

export function Field({ icon: Icon, ...props }: TextInputProps & { icon: LucideIcon }) {
  return (
    <View style={styles.field}>
      <Icon color={colors.muted} size={20} strokeWidth={1.6} />
      <TextInput style={styles.input} placeholderTextColor={colors.muted} autoCorrect={false} {...props} />
    </View>
  );
}

export function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.button, pressed && { opacity: 0.8 }]}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24, gap: 14, width: '100%', maxWidth: 440, alignSelf: 'center' },
  logo: { width: 64, height: 64, borderRadius: 20, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  title: { color: colors.text, fontSize: 30, fontWeight: 'bold', marginTop: 12 },
  subtitle: { color: colors.muted, fontSize: 15, marginBottom: 12 },
  field: { flexDirection: 'row', alignItems: 'center', gap: 12, height: 56, paddingHorizontal: 16, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  input: { flex: 1, height: '100%', color: colors.text, fontSize: 15 },
  button: { height: 56, borderRadius: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary, marginTop: 8 },
  buttonText: { color: colors.text, fontSize: 16, fontWeight: '600' },
  message: { color: colors.text, textAlign: 'center' },
  link: { color: colors.muted, textAlign: 'center', marginTop: 16 },
});