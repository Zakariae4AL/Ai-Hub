import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Tool } from '../data/tools';
import { colors } from '../theme/colors';
import { useRouter } from 'expo-router';

export default function ToolCard({ name, description, url }: Tool) {
    const router = useRouter();
  return (
    <Pressable
        onPress={() =>
        name === 'Higgsfield'
          ? Linking.openURL(url)
          : router.push({ pathname: '/chat' as any, params: { tool: name } })      }
      style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}>
      <View style={styles.badge}><Text style={styles.letter}>{name[0]}</Text></View>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.description}>{description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '48%', padding: 16, gap: 8, borderRadius: 16, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
  badge: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
  letter: { color: colors.text, fontSize: 17, fontWeight: '600' },
  name: { color: colors.text, fontSize: 16, fontWeight: '600' },
  description: { color: colors.muted, fontSize: 12 },
});