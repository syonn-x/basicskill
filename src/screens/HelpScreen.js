import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Linking,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function HelpScreen() {
  const { colors } = useTheme();
  const [expandedFAQ, setExpandedFAQ] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const styles = createStyles(colors);

  const faqs = [
    {
      id: 1,
      question: 'Bagaimana cara memulai belajar?',
      answer: 'Pilih skill yang ingin dipelajari dari halaman Home, lalu klik "Mulai Belajar". Anda akan melalui 3 modul pembelajaran sebelum mengikuti quiz.',
    },
    {
      id: 2,
      question: 'Apa itu Kelas Premium?',
      answer: 'Kelas Premium adalah kelas advance dengan video pembelajaran eksklusif dari expert. Setelah menyelesaikan quiz dengan skor minimal 80%, Anda akan mendapatkan badge khusus.',
    },
    {
      id: 3,
      question: 'Bagaimana cara mendapatkan badge?',
      answer: 'Badge didapatkan dengan menyelesaikan quiz basic atau quiz premium dengan skor minimal yang ditentukan. Badge akan otomatis muncul di profil Anda.',
    },
    {
      id: 4,
      question: 'Apakah bisa mengulang quiz?',
      answer: 'Ya, Anda bisa mengulang quiz kapan saja jika ingin meningkatkan skor atau mempelajari ulang materi.',
    },
    {
      id: 5,
      question: 'Bagaimana cara mengaktifkan Dark Mode?',
      answer: 'Buka halaman Profil, lalu aktifkan toggle "Mode Gelap" di bagian Pengaturan.',
    },
  ];

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert('Error', 'Mohon isi semua field');
      return;
    }

    // Simulate sending message
    Alert.alert(
      'Terima Kasih!',
      'Pesan Anda telah dikirim. Tim kami akan menghubungi Anda segera.',
      [
        {
          text: 'OK',
          onPress: () => {
            setName('');
            setEmail('');
            setMessage('');
          },
        },
      ]
    );
  };

  const openLink = (url) => {
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Tidak dapat membuka link');
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>💬</Text>
        <Text style={styles.headerTitle}>Pusat Bantuan</Text>
        <Text style={styles.headerDesc}>
          Kami siap membantu Anda! Temukan jawaban atau hubungi kami.
        </Text>
      </View>

      {/* Quick Contact */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Hubungi Kami</Text>
        <View style={styles.card}>
          <ContactButton
            colors={colors}
            emoji="📧"
            label="Email"
            value="support@basicskill.com"
            onPress={() => openLink('mailto:support@basicskill.com')}
          />
          <ContactButton
            colors={colors}
            emoji="💬"
            label="WhatsApp"
            value="+62 812-3456-7890"
            onPress={() => openLink('https://wa.me/6281234567890')}
          />
          <ContactButton
            colors={colors}
            emoji="📱"
            label="Instagram"
            value="@basicskill"
            onPress={() => openLink('https://instagram.com/basicskill')}
          />
          <ContactButton
            colors={colors}
            emoji="🐦"
            label="Twitter"
            value="@basicskill"
            onPress={() => openLink('https://twitter.com/basicskill')}
          />
        </View>
      </View>

      {/* FAQ */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Pertanyaan Umum (FAQ)</Text>
        <View style={styles.card}>
          {faqs.map((faq, index) => (
            <FAQItem
              key={faq.id}
              colors={colors}
              question={faq.question}
              answer={faq.answer}
              isExpanded={expandedFAQ === faq.id}
              onPress={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
              isLast={index === faqs.length - 1}
            />
          ))}
        </View>
      </View>

      {/* Contact Form */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Kirim Pesan</Text>
        <View style={styles.card}>
          <Text style={styles.formLabel}>Nama Lengkap</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan nama Anda"
            placeholderTextColor={colors.textTertiary}
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.formLabel}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="email@example.com"
            placeholderTextColor={colors.textTertiary}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.formLabel}>Pesan</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Tulis pesan Anda di sini..."
            placeholderTextColor={colors.textTertiary}
            value={message}
            onChangeText={setMessage}
            multiline
            numberOfLines={5}
            textAlignVertical="top"
          />

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} activeOpacity={0.8}>
            <Text style={styles.submitButtonText}>Kirim Pesan</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Office Hours */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Jam Operasional</Text>
        <View style={styles.card}>
          <Text style={styles.description}>
            📅 Senin - Jumat: 09:00 - 18:00 WIB{'\n'}
            📅 Sabtu: 09:00 - 15:00 WIB{'\n'}
            📅 Minggu & Libur: Tutup
          </Text>
          <Text style={styles.note}>
            * Kami akan merespons pesan Anda dalam 1x24 jam pada hari kerja
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

function ContactButton({ colors, emoji, label, value, onPress }) {
  const styles = createStyles(colors);
  return (
    <TouchableOpacity style={styles.contactButton} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.contactLeft}>
        <Text style={styles.contactEmoji}>{emoji}</Text>
        <View>
          <Text style={styles.contactLabel}>{label}</Text>
          <Text style={styles.contactValue}>{value}</Text>
        </View>
      </View>
      <Text style={styles.contactArrow}>›</Text>
    </TouchableOpacity>
  );
}

function FAQItem({ colors, question, answer, isExpanded, onPress, isLast }) {
  const styles = createStyles(colors);
  return (
    <View style={[styles.faqItem, isLast && styles.faqItemLast]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <View style={styles.faqQuestion}>
          <Text style={styles.faqQuestionText}>{question}</Text>
          <Text style={styles.faqIcon}>{isExpanded ? '−' : '+'}</Text>
        </View>
      </TouchableOpacity>
      {isExpanded && (
        <View style={styles.faqAnswer}>
          <Text style={styles.faqAnswerText}>{answer}</Text>
        </View>
      )}
    </View>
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

  // Header
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 20,
  },
  headerEmoji: {
    fontSize: 48,
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  headerDesc: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 20,
  },

  // Section
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
    marginLeft: 4,
  },

  // Card
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    elevation: 1,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },

  // Contact Button
  contactButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  contactLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  contactLabel: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 2,
  },
  contactValue: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
  },
  contactArrow: {
    fontSize: 24,
    color: colors.textTertiary,
  },

  // FAQ
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
    paddingVertical: 4,
  },
  faqItemLast: {
    borderBottomWidth: 0,
  },
  faqQuestion: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  faqQuestionText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginRight: 12,
  },
  faqIcon: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  faqAnswer: {
    paddingBottom: 12,
    paddingRight: 24,
  },
  faqAnswerText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },

  // Form
  formLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: colors.text,
  },
  textArea: {
    height: 120,
    paddingTop: 14,
  },
  submitButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
    elevation: 2,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Description
  description: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 22,
    marginBottom: 12,
  },
  note: {
    fontSize: 12,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
});
