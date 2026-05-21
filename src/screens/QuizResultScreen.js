import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { useTheme } from '../context/ThemeContext';

export default function QuizResultScreen({ navigation, route }) {
  const { skill, score, total, questions, answers } = route.params;
  const { colors } = useTheme();

  const percentage = Math.round((score / total) * 100);

  const getGrade = () => {
    if (percentage >= 90) return { label: 'Luar Biasa! 🏆', color: '#10B981' };
    if (percentage >= 75) return { label: 'Bagus! 🎉',      color: '#3B82F6' };
    if (percentage >= 60) return { label: 'Cukup Baik 👍',  color: '#F59E0B' };
    return                       { label: 'Perlu Belajar Lagi 📚', color: '#EF4444' };
  };

  const grade = getGrade();
  const styles = createStyles(colors);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Score Card */}
      <View style={styles.scoreCard}>
        <Text style={styles.skillTitle}>{skill.title}</Text>
        <View style={[styles.scoreCircle, { borderColor: grade.color }]}>
          <Text style={[styles.scoreNumber, { color: grade.color }]}>{percentage}%</Text>
          <Text style={styles.scoreLabel}>Skor</Text>
        </View>
        <Text style={[styles.gradeText, { color: grade.color }]}>{grade.label}</Text>
        <Text style={styles.scoreDetail}>
          {score} benar dari {total} soal
        </Text>
      </View>

      {/* Review Jawaban */}
      <Text style={styles.reviewTitle}>Review Jawaban</Text>

      {questions.map((q, i) => {
        const userAnswer  = answers[i]?.selected;
        const isCorrect   = userAnswer === q.answer;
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
      <TouchableOpacity
        style={styles.retryBtn}
        onPress={() => navigation.replace('Quiz', { skill, user: route.params.user })}
      >
        <Text style={styles.retryBtnText}>🔄 Ulangi Quiz</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.homeBtn}
        onPress={() => navigation.navigate('MainTabs')}
      >
        <Text style={styles.homeBtnText}>Kembali ke Beranda</Text>
      </TouchableOpacity>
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
  },
  homeBtnText: {
    color: colors.text,
    fontWeight: '600',
    fontSize: 16,
  },
});
