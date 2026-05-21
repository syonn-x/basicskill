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

export default function QuizScreen({ navigation, route }) {
  const { skill, user } = route.params;
  const { colors } = useTheme();

  console.log('[QuizScreen] Received params:', { skill, user });

  // State untuk learning modules
  const [mode, setMode] = useState('learning'); // 'learning' atau 'quiz'
  const [currentModule, setCurrentModule] = useState(0);
  const [completedModules, setCompletedModules] = useState([]);

  // State untuk quiz
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Learning modules - Dynamic based on skill
  const getCookingModules = () => [
    {
      id: 1,
      title: 'Persiapan & Keamanan Dapur',
      duration: '10 menit',
      type: 'text',
      content: `Selamat datang di pembelajaran Basic Memasak!\n\nSebelum mulai memasak, penting untuk memahami keamanan dan persiapan dapur:\n\n🧼 Kebersihan:\n• Cuci tangan dengan sabun sebelum memasak\n• Bersihkan area kerja dan peralatan\n• Pisahkan talenan untuk daging dan sayuran\n\n🔪 Keamanan:\n• Gunakan pisau yang tajam (lebih aman dari pisau tumpul)\n• Potong menjauhi tubuh\n• Jangan tinggalkan kompor menyala tanpa pengawasan\n\n📦 Persiapan (Mise en Place):\n• Siapkan semua bahan sebelum memasak\n• Ukur bumbu dan bahan\n• Potong sayuran sesuai kebutuhan`,
    },
    {
      id: 2,
      title: 'Teknik Dasar Memasak',
      duration: '15 menit',
      type: 'text',
      content: `Mari pelajari teknik dasar memasak yang wajib dikuasai:\n\n🔥 Teknik Memasak:\n1. Menumis (Sauté) - Memasak cepat dengan sedikit minyak\n2. Merebus (Boiling) - Memasak dalam air mendidih\n3. Mengukus (Steaming) - Memasak dengan uap air\n4. Menggoreng (Frying) - Memasak dengan minyak panas\n5. Memanggang (Grilling/Baking) - Memasak dengan panas kering\n\n🔪 Teknik Memotong:\n• Slice - Iris tipis\n• Dice - Potong dadu\n• Chop - Cincang kasar\n• Mince - Cincang halus\n• Julienne - Potong korek api\n\n⏰ Tips:\n• Panaskan wajan sebelum menumis\n• Jangan terlalu sering mengaduk\n• Masak dengan api sedang untuk hasil optimal`,
    },
    {
      id: 3,
      title: 'Praktik: Membuat Nasi Goreng',
      duration: '20 menit',
      type: 'practice',
      content: `Saatnya praktik membuat nasi goreng sederhana!\n\n🍳 Bahan yang Dibutuhkan:\n• 2 piring nasi putih (dingin/sisa kemarin)\n• 2 butir telur\n• 3 siung bawang putih (cincang)\n• 2 siung bawang merah (cincang)\n• Kecap manis, garam, merica\n• Minyak goreng\n• Sayuran (wortel, kol, sawi - optional)\n\n👨‍🍳 Langkah Memasak:\n1. Panaskan minyak, tumis bawang putih & merah hingga harum\n2. Masukkan telur, orak-arik hingga setengah matang\n3. Masukkan nasi, aduk rata\n4. Tambahkan kecap manis, garam, merica\n5. Aduk terus hingga bumbu merata dan nasi panas\n6. Koreksi rasa, sajikan hangat\n\n💡 Tips Sukses:\n• Gunakan nasi dingin agar tidak lengket\n• Api sedang-besar agar nasi tidak lembek\n• Jangan terlalu banyak kecap agar tidak gosong`,
    },
  ];

  const getDefaultModules = () => [
    {
      id: 1,
      title: 'Pengenalan Dasar',
      duration: '10 menit',
      type: 'text',
      content: `Selamat datang di pembelajaran ${skill.title}!\n\nDi modul ini, kamu akan mempelajari dasar-dasar yang penting untuk memahami ${skill.title}. Pastikan kamu memahami setiap konsep sebelum melanjutkan ke modul berikutnya.\n\nPoin-poin penting:\n• Konsep fundamental\n• Terminologi dasar\n• Praktik terbaik\n• Contoh penggunaan`,
    },
    {
      id: 2,
      title: 'Konsep Penting',
      duration: '15 menit',
      type: 'text',
      content: `Pada modul ini, kita akan membahas konsep-konsep penting yang perlu kamu kuasai.\n\nTopik yang akan dipelajari:\n1. Prinsip dasar\n2. Teknik fundamental\n3. Best practices\n4. Common mistakes\n\nPastikan kamu mencatat hal-hal penting!`,
    },
    {
      id: 3,
      title: 'Praktik & Latihan',
      duration: '20 menit',
      type: 'practice',
      content: `Saatnya praktik! Di modul ini kamu akan mengerjakan latihan untuk memperkuat pemahaman.\n\nLatihan meliputi:\n• Studi kasus\n• Problem solving\n• Hands-on practice\n• Real-world examples`,
    },
  ];

  // Pilih modules berdasarkan skill
  const modules = skill.title?.toLowerCase().includes('memasak') 
    ? getCookingModules() 
    : getDefaultModules();

  useEffect(() => {
    console.log('[QuizScreen] Mode changed to:', mode);
    if (mode === 'quiz' && questions.length === 0) {
      console.log('[QuizScreen] Fetching quiz questions...');
      fetchQuiz();
    }
  }, [mode]);

  const fetchQuiz = async () => {
    console.log('[QuizScreen] fetchQuiz started for skill:', skill?.id);
    setLoading(true);
    try {
      const skillId = skill?.id ?? 0;
      if (!skillId) {
        console.log('[QuizScreen] Invalid skill ID');
        Alert.alert('Error', 'Data skill tidak valid', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
        return;
      }

      console.log('[QuizScreen] Requesting quiz from API...');
      const res = await axios.get(`/getQuiz.php?skill_id=${skillId}`);
      console.log('[QuizScreen] Quiz response:', res.data);
      
      const quizData = Array.isArray(res.data) ? res.data : [];
      console.log('[QuizScreen] Quiz data length:', quizData.length);

      if (quizData.length === 0) {
        console.log('[QuizScreen] No quiz questions found');
        Alert.alert('Info', 'Belum ada soal untuk skill ini', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
        return;
      }

      console.log('[QuizScreen] Setting questions:', quizData.length, 'questions');
      setQuestions(quizData);
    } catch (e) {
      console.log('[QuizScreen] fetchQuiz error:', e);
      console.log('[QuizScreen] error response:', e.response?.data);
      Alert.alert('Error', 'Gagal memuat soal quiz: ' + e.message);
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  // Learning handlers
  const handleCompleteModule = () => {
    const currentModuleData = modules[currentModule];
    
    if (!completedModules.includes(currentModuleData.id)) {
      setCompletedModules([...completedModules, currentModuleData.id]);
    }

    if (currentModule === modules.length - 1) {
      // Selesai semua modul, langsung lanjut ke quiz
      console.log('[QuizScreen] All modules completed, switching to quiz mode');
      setMode('quiz');
    } else {
      console.log('[QuizScreen] Moving to next module:', currentModule + 1);
      setCurrentModule(currentModule + 1);
    }
  };

  const handlePreviousModule = () => {
    if (currentModule > 0) {
      setCurrentModule(currentModule - 1);
    }
  };

  // Quiz handlers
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
    try {
      await axios.post('/saveResult.php', {
        user_id: user?.id,
        skill_id: skill.id,
        score,
        total: questions.length,
      });
    } catch (e) {
      console.log('saveResult error:', e.message);
    }

    navigation.replace('QuizResult', {
      skill,
      score,
      total: questions.length,
      questions,
      answers: finalAnswers,
    });
  };

  if (loading) return <Loading />;

  const styles = createStyles(colors);

  // LEARNING MODE
  if (mode === 'learning') {
    const currentModuleData = modules[currentModule];
    const isLastModule = currentModule === modules.length - 1;

    return (
      <View style={styles.container}>
        {/* Progress Header */}
        <View style={styles.progressHeader}>
          <View style={styles.progressInfo}>
            <Text style={styles.skillTitle}>{skill.title}</Text>
            <Text style={styles.moduleTitle}>{currentModuleData.title}</Text>
          </View>
          <View style={styles.progressCircle}>
            <Text style={styles.progressText}>
              {currentModule + 1}/{modules.length}
            </Text>
          </View>
        </View>

        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${((currentModule + 1) / modules.length) * 100}%` },
            ]}
          />
        </View>

        {/* Content */}
        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          {/* Module Info */}
          <View style={styles.moduleInfo}>
            <View style={styles.moduleTag}>
              <Text style={styles.moduleTagText}>
                {currentModuleData.type === 'text' ? '📖 Materi' : '✏️ Praktik'}
              </Text>
            </View>
            <View style={styles.moduleTag}>
              <Text style={styles.moduleTagText}>⏱️ {currentModuleData.duration}</Text>
            </View>
          </View>

          {/* Module Content */}
          <View style={styles.contentCard}>
            <Text style={styles.contentText}>{currentModuleData.content}</Text>
          </View>

          {/* Tips Card */}
          <View style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>💡 Tips Belajar</Text>
            <Text style={styles.tipsText}>
              Baca dengan seksama dan jangan ragu untuk mengulang materi jika belum paham.
              Catat poin-poin penting untuk referensi di masa depan.
            </Text>
          </View>
        </ScrollView>

        {/* Navigation Footer */}
        <View style={styles.footer}>
          <TouchableOpacity
            style={[styles.navBtn, styles.prevBtn, currentModule === 0 && styles.navBtnDisabled]}
            onPress={handlePreviousModule}
            disabled={currentModule === 0}
          >
            <Text style={styles.navBtnText}>← Sebelumnya</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.navBtn, styles.nextBtn]}
            onPress={handleCompleteModule}
            activeOpacity={0.8}
          >
            <Text style={styles.nextBtnText}>
              {isLastModule ? 'Selesai & Mulai Kuis' : 'Lanjut →'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // QUIZ MODE
  if (!questions || questions.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.text }}>Tidak ada soal kuis yang bisa ditampilkan.</Text>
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

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.quizContent}>
      {/* Progress */}
      <View style={styles.progressRow}>
        <Text style={styles.progressTextQuiz}>
          Soal {current + 1} / {questions.length}
        </Text>
        <Text style={styles.skillNameQuiz}>{skill.title}</Text>
      </View>
      <View style={styles.progressBarQuiz}>
        <View style={[styles.progressFillQuiz, { width: `${progress}%` }]} />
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
            <Text style={[styles.optionText, selected === opt.key && styles.optionTextSelected, { marginLeft: 12 }]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Next Button */}
      <TouchableOpacity
        style={[styles.nextBtnQuiz, !selected && styles.nextBtnDisabled]}
        onPress={handleNext}
        disabled={!selected}
      >
        <Text style={styles.nextBtnTextQuiz}>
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

  // Learning Mode - Progress Header
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  progressInfo: {
    flex: 1,
  },
  skillTitle: {
    fontSize: 12,
    color: colors.textTertiary,
    marginBottom: 4,
  },
  moduleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
  },
  progressCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.primary,
  },
  progressText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
  },

  // Learning Mode - Content
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  moduleInfo: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  moduleTag: {
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
  },
  moduleTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#92400E',
  },
  contentCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    elevation: 1,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  contentText: {
    fontSize: 15,
    lineHeight: 26,
    color: colors.text,
  },
  tipsCard: {
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 13,
    lineHeight: 20,
    color: colors.text,
  },

  // Learning Mode - Footer
  footer: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  navBtn: {
    flex: 1,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  prevBtn: {
    backgroundColor: colors.divider,
    marginRight: 8,
  },
  navBtnDisabled: {
    opacity: 0.4,
  },
  navBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  nextBtn: {
    backgroundColor: colors.primary,
    marginLeft: 8,
    elevation: 2,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  nextBtnText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#fff',
  },

  // Quiz Mode
  quizContent: {
    padding: 20,
    paddingBottom: 40,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressTextQuiz: {
    fontWeight: 'bold',
    color: colors.primary,
    fontSize: 14,
  },
  skillNameQuiz: {
    color: colors.textSecondary,
    fontSize: 12,
    maxWidth: '50%',
    textAlign: 'right',
  },
  progressBarQuiz: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    marginBottom: 24,
    overflow: 'hidden',
  },
  progressFillQuiz: {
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
    flexShrink: 0,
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
  nextBtnQuiz: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  nextBtnDisabled: {
    backgroundColor: colors.textTertiary,
  },
  nextBtnTextQuiz: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
