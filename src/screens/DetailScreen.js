import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
} from 'react-native';

import { useTheme } from '../context/ThemeContext';

export default function DetailScreen({ route, navigation }) {
  const { skill, user } = route.params;
  const { colors } = useTheme();

  console.log('[DetailScreen] Received params:', { skill, user });

  const styles = createStyles(colors);

  return (
    <ScrollView style={styles.container}>
      {skill.image ? (
        <Image source={{ uri: skill.image }} style={styles.image} />
      ) : (
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderEmoji}>📖</Text>
        </View>
      )}

      <View style={styles.content}>
        {/* Badge kategori */}
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{skill.category || 'Umum'}</Text>
        </View>

        <Text style={styles.title}>{skill.title}</Text>
        <Text style={styles.description}>{skill.description}</Text>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Info */}
        <View style={styles.infoRow}>
          <InfoItem emoji="📚" label="Kategori" value={skill.category || 'Umum'} />
          <InfoItem emoji="🆓" label="Biaya" value="Gratis" />
          <InfoItem emoji="⭐" label="Level" value="Pemula" />
        </View>

        <View style={styles.divider} />

        {/* Premium CTA */}
        <View style={styles.premiumBox}>
          <Text style={styles.premiumTitle}>👑 Upgrade ke Premium</Text>
          <Text style={styles.premiumDesc}>
            Akses video pembelajaran eksklusif, quiz advance, dan dapatkan badge serta sertifikat!
          </Text>
          <TouchableOpacity
            style={styles.premiumBtn}
            onPress={() => {
              console.log('[DetailScreen] Premium clicked');
              navigation.navigate('AdvanceClass', { skill, user });
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.premiumBtnText}>Lihat Kelas Premium →</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.divider} />

        {/* Quiz CTA */}
        <View style={styles.quizBox}>
          <Text style={styles.quizTitle}>🎯 Mulai Pembelajaran & Kuis</Text>
          <Text style={styles.quizDesc}>
            Pelajari materi lengkap dengan modul terstruktur, lalu uji pemahamanmu dengan kuis.
          </Text>
          <TouchableOpacity
            style={styles.quizBtn}
            onPress={() => {
              console.log('[DetailScreen] Mulai Belajar clicked');
              console.log('[DetailScreen] Navigating to Quiz with:', { skill, user });
              navigation.navigate('Quiz', { skill, user });
            }}
            activeOpacity={0.8}
          >
            <Text style={styles.quizBtnText}>Mulai Belajar →</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

function InfoItem({ emoji, label, value }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  
  return (
    <View style={styles.infoItem}>
      <Text style={styles.infoEmoji}>{emoji}</Text>
      <Text style={[styles.infoValue, { marginTop: 4 }]}>{value}</Text>
      <Text style={[styles.infoLabel, { marginTop: 2 }]}>{label}</Text>
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  image: {
    width: '100%',
    height: 220,
  },
  imagePlaceholder: {
    width: '100%',
    height: 160,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderEmoji: {
    fontSize: 60,
  },
  content: {
    padding: 20,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.primaryLight,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 5,
    marginBottom: 12,
  },
  badgeText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
    lineHeight: 32,
  },
  description: {
    fontSize: 15,
    lineHeight: 26,
    color: colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.divider,
    marginVertical: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  infoItem: {
    alignItems: 'center',
  },
  infoEmoji: {
    fontSize: 24,
  },
  infoValue: {
    fontWeight: 'bold',
    color: colors.text,
    fontSize: 14,
  },
  infoLabel: {
    color: colors.textSecondary,
    fontSize: 12,
  },

  // Quiz CTA
  quizBox: {
    backgroundColor: colors.primaryLight,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  quizTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  quizDesc: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: 16,
  },
  quizBtn: {
    backgroundColor: colors.primary,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 2,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  quizBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },

  // Premium CTA
  premiumBox: {
    backgroundColor: '#FEF3C7',
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: '#F59E0B',
  },
  premiumTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#92400E',
    marginBottom: 8,
  },
  premiumDesc: {
    fontSize: 14,
    color: '#78350F',
    lineHeight: 22,
    marginBottom: 16,
  },
  premiumBtn: {
    backgroundColor: '#F59E0B',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#F59E0B',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  premiumBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
