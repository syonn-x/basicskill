import {
  TouchableOpacity,
  Text,
  StyleSheet
} from 'react-native';

import { useTheme } from '../context/ThemeContext';

export default function MenuCard({ title, onPress }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const createStyles = (colors) => StyleSheet.create({
  card: {
    backgroundColor: colors.primary,
    width: '48%',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});