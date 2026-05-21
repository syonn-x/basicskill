import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Alert } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function NotificationSettingsScreen() {
  const { colors } = useTheme();
  const [settings, setSettings] = useState({
    pushEnabled: true,
    emailEnabled: true,
    quizReminder: true,
    newSkill: true,
    badgeEarned: true,
    weeklyReport: false,
    promotions: false,
    soundEnabled: true,
    vibrationEnabled: true,
  });

  const styles = createStyles(colors);

  const toggleSetting = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSave = () => {
    Alert.alert('Tersimpan', 'Pengaturan notifikasi berhasil disimpan');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerEmoji}>🔔</Text>
        <Text style={styles.headerTitle}>Pengaturan Notifikasi</Text>
        <Text style={styles.headerDesc}>
          Atur notifikasi sesuai preferensi Anda
        </Text>
      </View>

      {/* General Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifikasi Umum</Text>
        <View style={styles.card}>
          <SettingItem
            colors={colors}
            emoji="📱"
            label="Push Notification"
            description="Terima notifikasi di perangkat"
            value={settings.pushEnabled}
            onToggle={() => toggleSetting('pushEnabled')}
          />
          <SettingItem
            colors={colors}
            emoji="📧"
            label="Email Notification"
            description="Terima notifikasi via email"
            value={settings.emailEnabled}
            onToggle={() => toggleSetting('emailEnabled')}
          />
        </View>
      </View>

      {/* Learning Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifikasi Pembelajaran</Text>
        <View style={styles.card}>
          <SettingItem
            colors={colors}
            emoji="📝"
            label="Pengingat Quiz"
            description="Ingatkan untuk menyelesaikan quiz"
            value={settings.quizReminder}
            onToggle={() => toggleSetting('quizReminder')}
          />
          <SettingItem
            colors={colors}
            emoji="✨"
            label="Skill Baru"
            description="Notifikasi saat ada skill baru"
            value={settings.newSkill}
            onToggle={() => toggleSetting('newSkill')}
          />
          <SettingItem
            colors={colors}
            emoji="🏆"
            label="Badge Diraih"
            description="Notifikasi saat mendapat badge"
            value={settings.badgeEarned}
            onToggle={() => toggleSetting('badgeEarned')}
          />
          <SettingItem
            colors={colors}
            emoji="📊"
            label="Laporan Mingguan"
            description="Ringkasan progress belajar mingguan"
            value={settings.weeklyReport}
            onToggle={() => toggleSetting('weeklyReport')}
          />
        </View>
      </View>

      {/* Marketing Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifikasi Marketing</Text>
        <View style={styles.card}>
          <SettingItem
            colors={colors}
            emoji="🎁"
            label="Promosi & Penawaran"
            description="Info promo dan diskon khusus"
            value={settings.promotions}
            onToggle={() => toggleSetting('promotions')}
          />
        </View>
      </View>

      {/* Sound & Vibration */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Suara & Getar</Text>
        <View style={styles.card}>
          <SettingItem
            colors={colors}
            emoji="🔊"
            label="Suara Notifikasi"
            description="Mainkan suara saat notifikasi"
            value={settings.soundEnabled}
            onToggle={() => toggleSetting('soundEnabled')}
          />
          <SettingItem
            colors={colors}
            emoji="📳"
            label="Getar"
            description="Getarkan perangkat saat notifikasi"
            value={settings.vibrationEnabled}
            onToggle={() => toggleSetting('vibrationEnabled')}
          />
        </View>
      </View>

      {/* Info */}
      <View style={styles.infoBox}>
        <Text style={styles.infoEmoji}>ℹ️</Text>
        <Text style={styles.infoText}>
          Pengaturan notifikasi akan otomatis tersimpan. Anda dapat mengubahnya kapan saja.
        </Text>
      </View>

      {/* Notification Schedule */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Jadwal Notifikasi</Text>
        <View style={styles.card}>
          <View style={styles.scheduleItem}>
            <Text style={styles.scheduleLabel}>Jam Aktif</Text>
            <Text style={styles.scheduleValue}>08:00 - 22:00</Text>
          </View>
          <View style={styles.scheduleItem}>
            <Text style={styles.scheduleLabel}>Hari Aktif</Text>
            <Text style={styles.scheduleValue}>Senin - Minggu</Text>
          </View>
          <Text style={styles.scheduleNote}>
            * Notifikasi hanya akan dikirim pada jam dan hari yang ditentukan
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

function SettingItem({ colors, emoji, label, description, value, onToggle }) {
  const styles = createStyles(colors);
  return (
    <View style={styles.settingItem}>
      <View style={styles.settingLeft}>
        <Text style={styles.settingEmoji}>{emoji}</Text>
        <View style={styles.settingText}>
          <Text style={styles.settingLabel}>{label}</Text>
          <Text style={styles.settingDesc}>{description}</Text>
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#D1D5DB', true: colors.primary }}
        thumbColor={value ? '#fff' : '#f4f3f4'}
      />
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
    padding: 8,
    elevation: 1,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },

  // Setting Item
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  settingEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  settingDesc: {
    fontSize: 12,
    color: colors.textSecondary,
  },

  // Info Box
  infoBox: {
    flexDirection: 'row',
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.primaryBorder,
  },
  infoEmoji: {
    fontSize: 20,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
    color: colors.textSecondary,
    lineHeight: 18,
  },

  // Schedule
  scheduleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.divider,
  },
  scheduleLabel: {
    fontSize: 14,
    color: colors.textSecondary,
  },
  scheduleValue: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  scheduleNote: {
    fontSize: 12,
    color: colors.textSecondary,
    fontStyle: 'italic',
    marginTop: 12,
    paddingHorizontal: 8,
  },
});
