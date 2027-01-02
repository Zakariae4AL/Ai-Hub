import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

export type Message = { id: string; text: string; mine: boolean };

export default function MessageBubble({ text, mine }: Message) {
  return (
    <View style={[styles.bubble, mine ? styles.mine : styles.reply]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: { maxWidth: '80%', padding: 14, borderRadius: 16, borderWidth: 1 },
  mine: { alignSelf: 'flex-end', backgroundColor: colors.primary, borderColor: colors.primary },
  reply: { alignSelf: 'flex-start', backgroundColor: colors.surface, borderColor: colors.border },
  text: { color: colors.text, fontSize: 14 },
});