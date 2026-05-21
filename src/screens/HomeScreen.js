import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';

import axios from '../services/axios';
import SkillCard from '../components/SkillCard';
import Loading from '../components/Loading';
import { useTheme } from '../context/ThemeContext';

const CATEGORIES = ['Semua', 'Teknologi', 'Desain', 'Bisnis', 'Bahasa', 'Keterampilan Hidup'];

export default function HomeScreen({ navigation, route }) {
  const user = route?.params?.user || null;
  const { colors } = useTheme();

  const [skills, setSkills]         = useState([]);
  const [filtered, setFiltered]     = useState([]);
  const [activeCategory, setActive] = useState('Semua');
  const [loading, setLoading]       = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    getSkills();
  }, []);

  useEffect(() => {
    if (activeCategory === 'Semua') {
      setFiltered(skills);
    } else {
      setFiltered(skills.filter((s) => s.category === activeCategory));
    }
  }, [activeCategory, skills]);

  const getSkills = async () => {
    try {
      const response = await axios.get('/getSkill.php');
      console.log('[HomeScreen] Skills response:', response.data);
      
      // Pastikan response.data adalah array
      const skillsData = Array.isArray(response.data) ? response.data : [];
      setSkills(skillsData);
      setFiltered(skillsData);
    } catch (error) {
      console.log('[HomeScreen] getSkills error:', error.message);
      console.log('[HomeScreen] error response:', error.response?.data);
      Alert.alert('Error', 'Gagal memuat data skill');
      setSkills([]);
      setFiltered([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    getSkills();
  };

  if (loading) return <Loading />;

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Selamat Pagi';
    if (hour < 15) return 'Selamat Siang';
    if (hour < 18) return 'Selamat Sore';
    return 'Selamat Malam';
  };

  const styles = createStyles(colors);

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
      }
    >
      {/* Banner Greeting */}
      <View style={styles.banner}>
        <View>
          <Text style={styles.greeting}>{greeting()},</Text>
          <Text style={styles.userName}>{user?.name || 'Pengguna'} 👋</Text>
          <Text style={styles.bannerSub}>Mau belajar skill apa hari ini?</Text>
        </View>
        <Text style={styles.bannerEmoji}>🎯</Text>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <StatCard emoji="📚" label="Total Skill" value={skills.length} />
        <StatCard emoji="🏆" label="Kategori" value={CATEGORIES.length - 1} />
        <StatCard emoji="⭐" label="Gratis" value="100%" />
      </View>

      {/* Category Filter */}
      <Text style={styles.sectionTitle}>Kategori</Text>
      <View style={styles.categoryContainer}>
        <FlatList
          data={CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.categoryList}
          nestedScrollEnabled={true}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.categoryBtn, activeCategory === item && styles.categoryBtnActive]}
              onPress={() => setActive(item)}
            >
              <Text style={[styles.categoryText, activeCategory === item && styles.categoryTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Skill List */}
      <View style={styles.skillHeader}>
        <Text style={styles.sectionTitle}>
          {activeCategory === 'Semua' ? 'Semua Skill' : activeCategory}
        </Text>
        <Text style={styles.skillCount}>{filtered.length} skill</Text>
      </View>

      {filtered.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyEmoji}>🔍</Text>
          <Text style={styles.emptyText}>Belum ada skill di kategori ini</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          renderItem={({ item }) => (
            <SkillCard
              item={item}
              onPress={() => navigation.navigate('Detail', { skill: item, user })}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          scrollEnabled={false}
        />
      )}

      <View style={{ height: 20 }} />
    </ScrollView>
  );
}

function StatCard({ emoji, label, value }) {
  const { colors } = useTheme();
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

  // Banner
  banner: {
    backgroundColor: colors.primary,
    margin: 15,
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  userName: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 2,
  },
  bannerSub: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 13,
    marginTop: 6,
  },
  bannerEmoji: {
    fontSize: 48,
  },

  // Stats
  statsRow: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.07,
    shadowRadius: 4,
    marginHorizontal: 5,
  },
  statEmoji: {
    fontSize: 22,
    marginBottom: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  statLabel: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 2,
  },

  // Section
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    paddingHorizontal: 15,
    marginBottom: 10,
  },

  // Category
  categoryContainer: {
    height: 50,
  },
  categoryList: {
    paddingHorizontal: 15,
    paddingBottom: 15,
  },
  categoryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  categoryBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },

  // Skill header
  skillHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 15,
    marginBottom: 5,
  },
  skillCount: {
    fontSize: 13,
    color: colors.textSecondary,
  },

  // Skill list wrapper
  skillList: {
    paddingHorizontal: 15,
  },

  // Empty
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 50,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 15,
  },
});
