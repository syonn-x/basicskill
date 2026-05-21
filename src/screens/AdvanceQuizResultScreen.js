import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { useTheme } from '../context/ThemeContext';

export default function AdvanceQuizResultScreen({ navigation, route }) {
  const { advanceClass, skill, score, total, percentage, passed, questions, answers, user } = route.params;
  const { colors } = useTheme();

  const getGrade = () => {
    if (percentage >= 90) return { label: 'Sempurna! 🏆', color: '#10B981', badge: '🥇' };
    if (percentage >= 80) return { label: 'Lulus! 🎉', color: '#3B82F6', badge: '🥈' };
    return { label: 'Belum Lulus 📚', color: '#EF4444', badge: '❌' };
  };

  const grade = getGrade();
  const styles = createStyles(colors);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Score Card */}
      <View style={styles.scoreCard}>
        <View style={styles.premiumBadge}>
          <Text style={styles.premiumBadgeText}>👑 PREMIUM QUIZ</Text>
        </View>
        
        <Text style={styles.skillTitle}>{advanceClass.title}</Text>
        
        <View style={[styles.scoreCircle, { borderColor: grade.color }]}>
          <Text style={[styles.scoreNumber, { color: grade.color }]}>{percentage}%</Text>
          <Text style={styles.scoreLabel}>Skor</Text>
        </View>
        
        <Text style={[styles.gradeText, { color: grade.color }]}>{grade.label}</Text>
        <Text style={styles.scoreDetail}>
          {score} benar dari {total} soal
        </Text>

        {/* Badge Section */}
        {passed && (
          <View style={styles.badgeSection}>
            <Text style={styles.badgeTitle}>🎊 Selamat! Kamu Mendapat Badge</Text>
            <View style={styles.badgeContainer}>
              <Text style={styles.badgeEmoji}>{grade.badge}</Text>
              <Text style={styles.badgeName}>
                {percentage >= 90 ? 'Master Badge' : 'Expert Badge'}
              </Text>
            </View>
            <Text style={styles.badgeDesc}>
              Badge ini menunjukkan bahwa kamu telah menguasai materi advance!
            </Text>
          </View>
        )}

        {!passed && (
          <View style={styles.failSection}>
            <Text style={styles.failTitle}>💪 Jangan Menyerah!</Text>
            <Text style={styles.failDesc}>
              Kamu perlu skor minimal 80% untuk lulus dan mendapatkan badge.
              Pelajari kembali materi dan coba lagi!
            </Text>
          </View>
        )}
      </View>

      {/* Review Jawaban */}
      <Text style={styles.reviewTitle}>Review Jawaban</Text>

      {questions.map((q, i) => {
        const userAnswer = answers[i]?.selected;
        const isCorrect = userAnswer === q.answer;
        const optionLabels = {
          a: q.option_a,
          b: q.option_b,
          c: q.option_c,
          d: q.option_d,
        };

        return (
          <View key={q.id} style={styles.reviewCard}>
            <View style={styles.reviewHeader}>
              <Text style={styles.reviewNum}>Soal {i + 1}</Text>
              <Text style={[styles.reviewStatus, { color: isCorrect ? '#10B981' : '#EF4444' }]}>
                {isCorrect ? '✓ Benar' : '✗ Salah'}
              </Text>
            </View>
            <Text style={styles.reviewQuestion}>{q.question}</Text>

            <View style={[styles.reviewAnswer, { backgroundColor: isCorrect ? '#ECFDF5' : '#FEF2F2' }]}>
              <Text style={styles.reviewAnswerLabel}>Jawaban kamu:</Text>
              <Text style={[styles.reviewAnswerText, { color: isCorrect ? '#10B981' : '#EF4444' }]}>
                {optionLabels[userAnswer] || '-'}
              </Text>
            </View>

            {!isCorrect && (
              <View style={[styles.reviewAnswer, { backgroundColor: '#ECFDF5' }]}>
                <Text style={styles.reviewAnswerLabel}>Jawaban benar:</Text>
                <Text style={[styles.reviewAnswerText, { color: '#10B981' }]}>
                  {optionLabels[q.answer]}
                </Text>
              </View>
            )}
          </View>
        );
      })}

      {/* Buttons */}
      {!passed && (
        <TouchableOpacity
          style={styles.retryBtn}
          onPress={() => navigation.replace('AdvanceQuiz', { advanceClass, skill, user })}
        >
          <Text style={styles.retryBtnText}>🔄 Ulangi Quiz</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity
        style={styles.homeBtn}
        onPress={() => navigation.navigate('MainTabs')}
      >
        <Text style={styles.homeBtnText}>Kembali ke Beranda</Text>
      </TouchableOpacity>

      {passed && (
        <TouchableOpacity
          style={styles.badgeBtn}
          onPress={() => navigation.navigate('Profile', { user })}
        >
          <Text style={styles.badgeBtnText}>Lihat Badge Saya 🏆</Text>
        </TouchableOpacity>
      )}
    </ScrollView>
  );
}

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },

  // Score Card
  scoreCard: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    marginBottom: 24,
    elevation: 3,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  premiumBadge: {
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
  skillTitle: {
    fontSize: 16,
    color: colors.textSecondary,
    marginBottom: 16,
    textAlign: 'center',
  },
  scoreCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  scoreNumber: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  scoreLabel: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  gradeText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  scoreDetail: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 20,
  },

  // Badge Section
  badgeSection: {
    width: '100%',
    backgroundColor: colors.primaryLight,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  badgeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
    textAlign: 'center',
  },
  badgeContainer: {
    alignItems: 'center',
    marginBottom: 12,
  },
  badgeEmoji: {
    fontSize: 64,
    marginBottom: 8,
  },
  badgeName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  badgeDesc: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },

  // Fail Section
  failSection: {
    width: '100%',
    backgroundColor: '#FEF2F2',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#EF4444',
  },
  failTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#DC2626',
    marginBottom: 8,
    textAlign: 'center',
  },
  failDesc: {
    fontSize: 13,
    color: '#991B1B',
    textAlign: 'center',
    lineHeight: 20,
  },

  // Review
  reviewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  reviewCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reviewNum: {
    fontWeight: 'bold',
    color: colors.primary,
    fontSize: 13,
  },
  reviewStatus: {
    fontWeight: 'bold',
    fontSize: 13,
  },
  reviewQuestion: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 10,
    lineHeight: 20,
  },
  reviewAnswer: {
    borderRadius: 10,
    padding: 10,
    marginBottom: 6,
  },
  reviewAnswerLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  reviewAnswerText: {
    fontSize: 14,
    fontWeight: '600',
  },

  // Buttons
  retryBtn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 12,
    marginTop: 8,
  },
  retryBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  homeBtn: {
    backgroundColor: colors.surface,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
  },
  homeBtnText: {
    color: colors.text,
    fontWeight: '600',
    fontSize: 16,
  },
  badgeBtn: {
    backgroundColor: '#FEF3C7',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#F59E0B',
  },
  badgeBtnText: {
    color: '#92400E',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
