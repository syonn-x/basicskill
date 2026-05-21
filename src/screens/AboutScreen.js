import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function AboutScreen() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  const openLink = (url) => {
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Tidak dapat membuka link');
    });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* App Logo */}
      <View style={styles.logoContainer}>
        <View style={styles.logo}>
          <Text style={styles.logoText}>B</Text>
        </View>
        <Text style={styles.appName}>BasicSkill</Text>
        <Text style={styles.tagline}>Belajar Skill Baru, Raih Masa Depan</Text>
      </View>

      {/* Version Info */}
      <View style={styles.card}>
        <InfoRow colors={colors} label="Versi Aplikasi" value="1.0.0" />
        <InfoRow colors={colors} label="Build Number" value="100" />
        <InfoRow colors={colors} label="Rilis" value="Mei 2026" />
        <InfoRow colors={colors} label="Platform" value="React Native" />
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tentang BasicSkill</Text>
        <View style={styles.card}>
          <Text style={styles.description}>
            BasicSkill adalah platform pembelajaran online yang membantu Anda menguasai berbagai skill dasar yang dibutuhkan di era digital.
          </Text>
          <Text style={styles.description}>
            Dari teknologi, desain, bisnis, hingga bahasa - semua bisa dipelajari dengan mudah dan menyenangkan!
          </Text>
        </View>
      </View>

      {/* Features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Fitur Utama</Text>
        <View style={styles.card}>
          <FeatureItem colors={colors} emoji="📚" title="8+ Skills" desc="Berbagai skill dari berbagai kategori" />
          <FeatureItem colors={colors} emoji="🎯" title="Quiz Interaktif" desc="Uji kemampuan dengan quiz" />
          <FeatureItem colors={colors} emoji="👑" title="Kelas Premium" desc="Akses video dan materi eksklusif" />
          <FeatureItem colors={colors} emoji="🏆" title="Badge System" desc="Dapatkan badge setelah menyelesaikan" />
          <FeatureItem colors={colors} emoji="🌙" title="Dark Mode" desc="Nyaman di mata, kapan saja" />
        </View>
      </View>

      {/* Developer */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Developer</Text>
        <View style={styles.card}>
          <Text style={styles.description}>
            Dikembangkan dengan ❤️ oleh Tim BasicSkill
          </Text>
          <Text style={styles.description}>
            © 2026 BasicSkill. All rights reserved.
          </Text>
        </View>
      </View>

      {/* Links */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tautan</Text>
        <View style={styles.card}>
          <LinkButton colors={colors} emoji="🌐" label="Website" onPress={() => openLink('https://basicskill.com')} />
          <LinkButton colors={colors} emoji="📧" label="Email" onPress={() => openLink('mailto:support@basicskill.com')} />
          <LinkButton colors={colors} emoji="📱" label="Instagram" onPress={() => openLink('https://instagram.com/basicskill')} />
          <LinkButton colors={colors} emoji="🐦" label="Twitter" onPress={() => openLink('https://twitter.com/basicskill')} />
        </View>
      </View>

      {/* Legal */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Legal</Text>
        <View style={styles.card}>
          <LinkButton colors={colors} emoji="📄" label="Syarat & Ketentuan" onPress={() => {}} />
          <LinkButton colors={colors} emoji="🔒" label="Kebijakan Privasi" onPress={() => {}} />
          <LinkButton colors={colors} emoji="⚖️" label="Lisensi" onPress={() => {}} />
        </View>
      </View>

      <Text style={styles.footer}>Made with React Native & Expo</Text>
    </ScrollView>
  );
}

function InfoRow({ colors, label, value }) {
  const styles = createStyles(colors);
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

function FeatureItem({ colors, emoji, title, desc }) {
  const styles = createStyles(colors);
  return (
    <View style={styles.featureItem}>
      <Text style={styles.featureEmoji}>{emoji}</Text>
      <View style={styles.featureText}>
        <Text style={styles.featureTitle}>{title}</Text>
        <Text style={styles.featureDesc}>{desc}</Text>
      </View>
    </View>
  );
}

function LinkButton({ colors, emoji, label, onPress }) {
  const styles = createStyles(colors);
  return (
    <TouchableOpacity style={styles.linkButton} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.linkLeft}>
        <Text style={styles.linkEmoji}>{emoji}</Text>
        <Text style={styles.linkLabel}>{label}</Text>
      </View>
      <Text style={styles.linkArrow}>›</Text>
    </TouchableOpacity>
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

  // Logo
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
    paddingVertical: 20,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    elevation: 4,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  logoText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
  },
  appName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  tagline: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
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

  // Info Row
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  infoLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },

  // Section
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
    marginLeft: 4,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: 12,
  },

  // Feature Item
  featureItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  featureEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  // Link Button
  linkButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  linkLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkEmoji: {
    fontSize: 18,
    marginRight: 10,
  },
  linkLabel: {
    fontSize: 15,
    color: colors.text,
    fontWeight: '500',
  },
  linkArrow: {
    fontSize: 24,
    color: colors.textTertiary,
  },

  // Footer
  footer: {
    textAlign: 'center',
    color: colors.textTertiary,
    fontSize: 12,
    marginTop: 24,
  },
});
