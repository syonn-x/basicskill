import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';

import { useTheme } from '../context/ThemeContext';

const INTERESTS = [
  { id: 1, name: 'Teknologi', emoji: '💻', category: 'Teknologi' },
  { id: 2, name: 'Desain', emoji: '🎨', category: 'Desain' },
  { id: 3, name: 'Bisnis', emoji: '💼', category: 'Bisnis' },
  { id: 4, name: 'Bahasa', emoji: '🌍', category: 'Bahasa' },
  { id: 5, name: 'Marketing', emoji: '📱', category: 'Bisnis' },
  { id: 6, name: 'Programming', emoji: '⌨️', category: 'Teknologi' },
  { id: 7, name: 'UI/UX', emoji: '📐', category: 'Desain' },
  { id: 8, name: 'Data Science', emoji: '📊', category: 'Teknologi' },
];

export default function OnboardingScreen({ navigation, route }) {
  const { user } = route.params;
  const { colors } = useTheme();
  const [selected, setSelected] = useState([]);

  const toggleInterest = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const handleContinue = () => {
    if (selected.length === 0) {
      Alert.alert('Pilih Minat', 'Pilih minimal 1 minat untuk melanjutkan');
      return;
    }

    // Simpan minat user (bisa disimpan ke backend/AsyncStorage)
    navigation.replace('MainTabs', { user, interests: selected });
  };

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>B</Text>
        </View>
        <Text style={styles.title}>Selamat Datang! 👋</Text>
        <Text style={styles.subtitle}>
          Pilih minat kamu untuk mendapatkan rekomendasi skill yang sesuai
        </Text>
      </View>

      {/* Progress Indicator */}
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: '50%' }]} />
        </View>
        <Text style={styles.progressText}>Langkah 1 dari 2</Text>
      </View>

      {/* Interest Grid */}
      <FlatList
        data={INTERESTS}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.grid}
        renderItem={({ item }) => {
          const isSelected = selected.includes(item.id);
          return (
            <TouchableOpacity
              style={[styles.interestCard, isSelected && styles.interestCardSelected]}
              onPress={() => toggleInterest(item.id)}
              activeOpacity={0.7}
            >
              <Text style={styles.interestEmoji}>{item.emoji}</Text>
              <Text style={[styles.interestName, isSelected && styles.interestNameSelected]}>
                {item.name}
              </Text>
              {isSelected && (
                <View style={styles.checkmark}>
                  <Text style={styles.checkmarkText}>✓</Text>
                </View>
              )}
            </TouchableOpacity>
          );
        }}
      />

      {/* Continue Button */}
      <View style={styles.footer}>
        <Text style={styles.selectedCount}>
          {selected.length} minat dipilih
        </Text>
        <TouchableOpacity
          style={[styles.continueBtn, selected.length === 0 && styles.continueBtnDisabled]}
          onPress={handleContinue}
          disabled={selected.length === 0}
          activeOpacity={0.8}
        >
          <Text style={styles.continueBtnText}>Lanjutkan →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: 40,
    paddingHorizontal: 24,
    paddingBottom: 20,
  },
  logoCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },

  // Progress
  progressContainer: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  progressBar: {
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: colors.textTertiary,
    textAlign: 'center',
  },

  // Grid
  grid: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  interestCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    margin: 8,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    position: 'relative',
    minHeight: 120,
    justifyContent: 'center',
  },
  interestCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  interestEmoji: {
    fontSize: 40,
    marginBottom: 12,
  },
  interestName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  interestNameSelected: {
    color: colors.primary,
    fontWeight: 'bold',
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },

  // Footer
  footer: {
    padding: 24,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  selectedCount: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 12,
  },
  continueBtn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 2,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  continueBtnDisabled: {
    backgroundColor: colors.textTertiary,
  },
  continueBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
