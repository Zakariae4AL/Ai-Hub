import { useState } from 'react';
import { FlatList, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowUp, ChevronLeft } from 'lucide-react-native';
import GlowBackground from '../components/GlowBackground';
import MessageBubble, { Message } from '../components/MessageBubble';
import { colors } from '../theme/colors';

export default function Chat() {
  const { tool } = useLocalSearchParams<{ tool: string }>();
  const router = useRouter();
  const [text, setText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  const send = () => {
    const value = text.trim();
    if (!value) return;
    const id = Date.now().toString();
    setMessages((old) => [
      ...old,
      { id, text: value, mine: true },
      { id: `${id}-reply`, text: 'Demo reply. The real AI comes soon.', mine: false },
    ]);
    setText('');
  };

  return (
    <View style={styles.screen}>
      <GlowBackground />
      <SafeAreaView style={styles.inner}>
        <KeyboardAvoidingView style={styles.inner} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <View style={styles.header}>
            <Pressable onPress={() => router.replace('/home')} accessibilityLabel="Back">
              <ChevronLeft color={colors.text} size={26} />
            </Pressable>
            <Text style={styles.title}>{tool ?? 'Chat'}</Text>
          </View>
          <FlatList
            data={messages}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <MessageBubble {...item} />}
            contentContainerStyle={styles.list}
          />
          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              value={text}
              onChangeText={setText}
              onSubmitEditing={send}
              placeholder="Type a message"
              placeholderTextColor={colors.muted}
            />
            <Pressable style={styles.send} onPress={send} accessibilityLabel="Send">
              <ArrowUp color={colors.text} size={20} />
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  inner: { flex: 1, width: '100%', maxWidth: 440, alignSelf: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  title: { color: colors.text, fontSize: 18, fontWeight: '600' },
  list: { padding: 16, gap: 12 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 8, margin: 16, padding: 8, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  input: { flex: 1, paddingHorizontal: 8, color: colors.text, fontSize: 15 },
  send: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
});