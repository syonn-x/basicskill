import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';

import axios from '../services/axios';
import Loading from '../components/Loading';
import { useTheme } from '../context/ThemeContext';

export default function AdvanceClassScreen({ navigation, route }) {
  const { skill, user } = route.params;
  const { colors } = useTheme();
  const [advanceClass, setAdvanceClass] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdvanceClass();
  }, []);

  const fetchAdvanceClass = async () => {
    try {
      const response = await axios.get(`/getAdvanceClass.php?skill_id=${skill.id}`);
      console.log('[AdvanceClassScreen] Response:', response.data);
      
      if (response.data.success && response.data.data) {
        setAdvanceClass(response.data.data);
      } else {
        Alert.alert('Info', 'Belum ada kelas advance untuk skill ini');
        navigation.goBack();
      }
    } catch (error) {
      console.log('[AdvanceClassScreen] Error:', error.message);
      Alert.alert('Error', 'Gagal memuat kelas advance');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const openVideo = (videoUrl) => {
    Linking.openURL(videoUrl).catch(() => {
      Alert.alert('Error', 'Tidak dapat membuka video');
    });
  };

  const startQuiz = () => {
    navigation.navigate('AdvanceQuiz', { 
      advanceClass, 
      skill, 
      user 
    });
  };

  if (loading) return <Loading />;
  if (!advanceClass) return null;

  const styles = createStyles(colors);

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.premiumBadge}>
          <Text style={styles.premiumBadgeText}>👑 PREMIUM</Text>
        </View>
        <Text style={styles.title}>{advanceClass.title}</Text>
        <Text style={styles.description}>{advanceClass.description}</Text>
      </View>

      {/* Videos Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📹 Video Pembelajaran</Text>
        {advanceClass.videos && advanceClass.videos.length > 0 ? (
          advanceClass.videos.map((video, index) => (
            <TouchableOpacity
              key={video.id}
              style={styles.videoCard}
              onPress={() => openVideo(video.video_url)}
              activeOpacity={0.8}
            >
              <View style={styles.videoIcon}>
                <Text style={styles.videoIconText}>▶️</Text>
              </View>
              <View style={styles.videoInfo}>
                <Text style={styles.videoTitle}>{video.title}</Text>
                <Text style={styles.videoDuration}>⏱️ {video.duration}</Text>
              </View>
              <Text style={styles.videoArrow}>›</Text>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={styles.emptyText}>Belum ada video tersedia</Text>
        )}
      </View>

      {/* Quiz Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 Uji Kemampuan</Text>
        <View style={styles.quizCard}>
          <Text style={styles.quizTitle}>Quiz Advance</Text>
          <Text style={styles.quizDesc}>
            Selesaikan quiz untuk mendapatkan badge dan sertifikat
          </Text>
          <View style={styles.quizStats}>
            <View style={styles.quizStat}>
              <Text style={styles.quizStatValue}>
                {advanceClass.quiz_count || 0}
              </Text>
              <Text style={styles.quizStatLabel}>Soal</Text>
            </View>
            <View style={styles.quizStat}>
              <Text style={styles.quizStatValue}>80%</Text>
              <Text style={styles.quizStatLabel}>Min. Skor</Text>
            </View>
            <View style={styles.quizStat}>
              <Text style={styles.quizStatValue}>🏆</Text>
              <Text style={styles.quizStatLabel}>Badge</Text>
            </View>
          </View>
          <TouchableOpacity
            style={styles.quizButton}
            onPress={startQuiz}
            activeOpacity={0.8}
          >
            <Text style={styles.quizButtonText}>Mulai Quiz →</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Benefits Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>✨ Keuntungan Premium</Text>
        <View style={styles.benefitCard}>
          <BenefitItem emoji="🎥" text="Akses video pembelajaran eksklusif" />
          <BenefitItem emoji="🏆" text="Dapatkan badge setelah lulus quiz" />
          <BenefitItem emoji="📜" text="Sertifikat digital" />
          <BenefitItem emoji="💬" text="Akses ke komunitas premium" />
          <BenefitItem emoji="🎯" text="Materi pembelajaran lebih mendalam" />
        </View>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

function BenefitItem({ emoji, text }) {
  const { colors } = useTheme();
  const styles = createStyles(colors);
  
  return (
    <View style={styles.benefitItem}>
      <Text style={styles.benefitEmoji}>{emoji}</Text>
      <Text style={styles.benefitText}>{text}</Text>
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  premiumBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 12,
  },
  premiumBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#92400E',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  description: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
  },

  // Section
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },

  // Video Card
  videoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  videoIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  videoIconText: {
    fontSize: 20,
  },
  videoInfo: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  videoDuration: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  videoArrow: {
    fontSize: 28,
    color: colors.textTertiary,
  },

  // Quiz Card
  quizCard: {
    backgroundColor: colors.primaryLight,
    borderRadius: 20,
    padding: 20,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  quizTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  quizDesc: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
    lineHeight: 20,
  },
  quizStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  quizStat: {
    alignItems: 'center',
  },
  quizStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  quizStatLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  quizButton: {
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
  quizButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Benefits
  benefitCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  benefitEmoji: {
    fontSize: 24,
    marginRight: 12,
    width: 32,
  },
  benefitText: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },

  emptyText: {
    textAlign: 'center',
    color: colors.textSecondary,
    fontSize: 14,
    paddingVertical: 20,
  },
});
