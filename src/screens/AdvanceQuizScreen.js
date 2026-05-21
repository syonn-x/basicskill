import { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
} from 'react-native';

import axios from '../services/axios';
import Loading from '../components/Loading';
import { useTheme } from '../context/ThemeContext';

export default function AdvanceQuizScreen({ navigation, route }) {
  const { advanceClass, skill, user } = route.params;
  const { colors } = useTheme();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuiz();
  }, []);

  const fetchQuiz = async () => {
    try {
      const response = await axios.get(`/getAdvanceQuiz.php?advance_class_id=${advanceClass.id}`);
      console.log('[AdvanceQuizScreen] Response:', response.data);
      
      if (response.data.success && response.data.data) {
        setQuestions(response.data.data);
      } else {
        Alert.alert('Info', 'Belum ada soal quiz');
        navigation.goBack();
      }
    } catch (error) {
      console.log('[AdvanceQuizScreen] Error:', error.message);
      Alert.alert('Error', 'Gagal memuat quiz');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (option) => {
    setSelected(option);
  };

  const handleNext = () => {
    if (!selected) {
      Alert.alert('Pilih jawaban', 'Pilih salah satu jawaban terlebih dahulu');
      return;
    }

    const newAnswers = [...answers, { question_id: questions[current].id, selected }];
    setAnswers(newAnswers);
    setSelected(null);

    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      // Hitung skor
      const score = newAnswers.filter(
        (a, i) => a.selected === questions[i].answer
      ).length;
      finishQuiz(score, newAnswers);
    }
  };

  const finishQuiz = async (score, finalAnswers) => {
    const percentage = Math.round((score / questions.length) * 100);
    const passed = percentage >= 80;

    try {
      // Simpan progress dan badge jika lulus
      await axios.post('/saveAdvanceProgress.php', {
        user_id: user?.id,
        advance_class_id: advanceClass.id,
        score: percentage,
        completed: passed ? 1 : 0,
      });

      navigation.replace('AdvanceQuizResult', {
        advanceClass,
        skill,
        score,
        total: questions.length,
        percentage,
        passed,
        questions,
        answers: finalAnswers,
        user,
      });
    } catch (error) {
      console.log('[AdvanceQuizScreen] Save error:', error.message);
      // Tetap lanjut ke hasil meskipun gagal save
      navigation.replace('AdvanceQuizResult', {
        advanceClass,
        skill,
        score,
        total: questions.length,
        percentage,
        passed,
        questions,
        answers: finalAnswers,
        user,
      });
    }
  };

  if (loading) return <Loading />;

  if (!questions || questions.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.text }}>Tidak ada soal quiz yang tersedia.</Text>
      </View>
    );
  }

  const q = questions[current];
  const options = [
    { key: 'a', label: q.option_a },
    { key: 'b', label: q.option_b },
    { key: 'c', label: q.option_c },
    { key: 'd', label: q.option_d },
  ];
  const progress = ((current + 1) / questions.length) * 100;

  const styles = createStyles(colors);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Premium Badge */}
      <View style={styles.premiumBadge}>
        <Text style={styles.premiumBadgeText}>👑 PREMIUM QUIZ</Text>
      </View>

      {/* Progress */}
      <View style={styles.progressRow}>
        <Text style={styles.progressText}>
          Soal {current + 1} / {questions.length}
        </Text>
        <Text style={styles.skillName}>{advanceClass.title}</Text>
      </View>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      {/* Question */}
      <View style={styles.questionBox}>
        <Text style={styles.questionNumber}>Pertanyaan {current + 1}</Text>
        <Text style={styles.questionText}>{q.question}</Text>
      </View>

      {/* Options */}
      <View style={styles.optionsContainer}>
        {options.map((opt) => (
          <TouchableOpacity
            key={opt.key}
            style={[
              styles.option,
              selected === opt.key && styles.optionSelected,
            ]}
            onPress={() => handleSelect(opt.key)}
            activeOpacity={0.8}
          >
            <View style={[styles.optionBadge, selected === opt.key && styles.optionBadgeSelected]}>
              <Text style={[styles.optionBadgeText, selected === opt.key && styles.optionBadgeTextSelected]}>
                {opt.key.toUpperCase()}
              </Text>
            </View>
            <Text style={[styles.optionText, selected === opt.key && styles.optionTextSelected]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Next Button */}
      <TouchableOpacity
        style={[styles.nextBtn, !selected && styles.nextBtnDisabled]}
        onPress={handleNext}
        disabled={!selected}
      >
        <Text style={styles.nextBtnText}>
          {current + 1 === questions.length ? 'Selesai & Lihat Hasil' : 'Soal Berikutnya →'}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },

  // Premium Badge
  premiumBadge: {
    alignSelf: 'center',
    backgroundColor: '#FEF3C7',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 20,
  },
  premiumBadgeText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#92400E',
  },

  // Progress
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressText: {
    fontWeight: 'bold',
    color: colors.primary,
    fontSize: 14,
  },
  skillName: {
    color: colors.textSecondary,
    fontSize: 12,
    maxWidth: '50%',
    textAlign: 'right',
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    marginBottom: 24,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 4,
  },

  // Question
  questionBox: {
    backgroundColor: colors.surface,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  questionNumber: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  questionText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    lineHeight: 26,
  },

  // Options
  optionsContainer: {
    marginBottom: 24,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: colors.border,
    marginBottom: 12,
  },
  optionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  optionBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.divider,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  optionBadgeSelected: {
    backgroundColor: colors.primary,
  },
  optionBadgeText: {
    fontWeight: 'bold',
    color: colors.textSecondary,
    fontSize: 14,
  },
  optionBadgeTextSelected: {
    color: '#fff',
  },
  optionText: {
    flex: 1,
    fontSize: 15,
    color: colors.text,
  },
  optionTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },

  // Next button
  nextBtn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  nextBtnDisabled: {
    backgroundColor: colors.textTertiary,
  },
  nextBtnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
