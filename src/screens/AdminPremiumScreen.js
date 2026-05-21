import { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';

import axios from '../services/axios';
import Loading from '../components/Loading';
import { useTheme } from '../context/ThemeContext';

export default function AdminPremiumScreen({ navigation, route }) {
  const { user } = route.params;
  const { colors } = useTheme();
  const [stats, setStats] = useState({
    total_advance_classes: 0,
    total_videos: 0,
    total_quizzes: 0,
    total_badges: 0,
    total_user_badges: 0,
    total_progress: 0,
  });
  const [advanceClasses, setAdvanceClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch stats
      const statsResponse = await axios.get('/getAdminPremiumStats.php');
      if (statsResponse.data.success) {
        setStats(statsResponse.data.data);
      }

      // Fetch advance classes
      const classesResponse = await axios.get('/getAdminAdvanceClasses.php');
      if (classesResponse.data.success) {
        setAdvanceClasses(classesResponse.data.data);
      }
    } catch (error) {
      console.log('[AdminPremiumScreen] Error:', error.message);
      Alert.alert('Error', 'Gagal memuat data premium');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  if (loading) return <Loading />;

  const styles = createStyles(colors);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>👑 Admin Premium Dashboard</Text>
        <Text style={styles.headerSubtitle}>Kelola konten premium & badge</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <StatCard colors={colors} emoji="🎓" label="Advance Classes" value={stats.total_advance_classes} />
        <StatCard colors={colors} emoji="📹" label="Videos" value={stats.total_videos} />
        <StatCard colors={colors} emoji="❓" label="Quiz Questions" value={stats.total_quizzes} />
      </View>

      <View style={styles.statsContainer}>
        <StatCard colors={colors} emoji="🏆" label="Total Badges" value={stats.total_badges} />
        <StatCard colors={colors} emoji="⭐" label="User Badges" value={stats.total_user_badges} />
        <StatCard colors={colors} emoji="📊" label="User Progress" value={stats.total_progress} />
      </View>

      {/* Advance Classes List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Advance Classes</Text>
        {advanceClasses.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>Belum ada advance class</Text>
          </View>
        ) : (
          advanceClasses.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.classCard}
              onPress={() => navigation.navigate('AdminAdvanceDetail', { advanceClass: item, user })}
              activeOpacity={0.8}
            >
              <View style={styles.classHeader}>
                <View style={styles.premiumBadge}>
                  <Text style={styles.premiumBadgeText}>👑 PREMIUM</Text>
                </View>
                <Text style={styles.priceText}>Rp {parseFloat(item.price).toLocaleString('id-ID')}</Text>
              </View>
              <Text style={styles.classTitle}>{item.title}</Text>
              <Text style={styles.classSkill}>Skill: {item.skill_title}</Text>
              <View style={styles.classStats}>
                <Text style={styles.classStat}>📹 {item.total_videos} videos</Text>
                <Text style={styles.classStat}>❓ {item.total_quizzes} quiz</Text>
                <Text style={styles.classStat}>👥 {item.total_users} users</Text>
              </View>
            </TouchableOpacity>
          ))
        )}
      </View>

      {/* Action Buttons */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Kelola Data</Text>
        
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate('AdminBadges', { user })}
          activeOpacity={0.8}
        >
          <Text style={styles.actionBtnEmoji}>🏆</Text>
          <View style={styles.actionBtnContent}>
            <Text style={styles.actionBtnTitle}>Kelola Badges</Text>
            <Text style={styles.actionBtnDesc}>Lihat dan kelola semua badges</Text>
          </View>
          <Text style={styles.actionBtnArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate('AdminUserProgress', { user })}
          activeOpacity={0.8}
        >
          <Text style={styles.actionBtnEmoji}>📊</Text>
          <View style={styles.actionBtnContent}>
            <Text style={styles.actionBtnTitle}>User Progress</Text>
            <Text style={styles.actionBtnDesc}>Lihat progress pembelajaran user</Text>
          </View>
          <Text style={styles.actionBtnArrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => navigation.navigate('AdminUserBadges', { user })}
          activeOpacity={0.8}
        >
          <Text style={styles.actionBtnEmoji}>⭐</Text>
          <View style={styles.actionBtnContent}>
            <Text style={styles.actionBtnTitle}>User Badges</Text>
            <Text style={styles.actionBtnDesc}>Lihat badges yang dimiliki user</Text>
          </View>
          <Text style={styles.actionBtnArrow}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

function StatCard({ colors, emoji, label, value }) {
  const styles = createStyles(colors);
  
  return (
    <View style={styles.statCard}>
      <Text style={styles.statEmoji}>{emoji}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    padding: 20,
    paddingTop: 30,
    paddingBottom: 30,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },

  // Stats
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginTop: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 5,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  statEmoji: {
    fontSize: 28,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'center',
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

  // Class Card
  classCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    borderWidth: 2,
    borderColor: colors.primaryBorder,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  premiumBadge: {
    backgroundColor: '#FEF3C7',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  premiumBadgeText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#92400E',
  },
  priceText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#F59E0B',
  },
  classTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  classSkill: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  classStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  classStat: {
    fontSize: 12,
    color: colors.textSecondary,
  },

  // Action Button
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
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
  actionBtnEmoji: {
    fontSize: 32,
    marginRight: 16,
  },
  actionBtnContent: {
    flex: 1,
  },
  actionBtnTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 2,
  },
  actionBtnDesc: {
    fontSize: 13,
    color: colors.textSecondary,
  },
  actionBtnArrow: {
    fontSize: 28,
    color: colors.textTertiary,
  },

  // Empty
  emptyCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
