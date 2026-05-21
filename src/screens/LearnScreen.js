import { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import axios from '../services/axios';
import SkillCard from '../components/SkillCard';
import Loading from '../components/Loading';
import { useTheme } from '../context/ThemeContext';

const CATEGORIES = ['Semua', 'Teknologi', 'Desain', 'Bisnis', 'Bahasa', 'Keterampilan Hidup'];

export default function LearnScreen({ navigation, route }) {
  const user = route?.params?.user || null;
  const { colors } = useTheme();
  const [skills, setSkills]         = useState([]);
  const [filtered, setFiltered]     = useState([]);
  const [activeCategory, setActive] = useState('Semua');
  const [loading, setLoading]       = useState(true);

  useEffect(() => {
    fetchSkills();
  }, []);

  useEffect(() => {
    if (activeCategory === 'Semua') {
      setFiltered(skills);
    } else {
      setFiltered(skills.filter((s) => s.category === activeCategory));
    }
  }, [activeCategory, skills]);

  const fetchSkills = async () => {
    try {
      const res = await axios.get('/getSkill.php');
      setSkills(res.data);
      setFiltered(res.data);
    } catch (e) {
      console.log('LearnScreen error:', e.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      {/* Category Filter */}
      <View style={styles.categoryWrapper}>
        <View style={styles.categoryScrollContainer}>
          <FlatList
            data={CATEGORIES}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.categoryList}
            nestedScrollEnabled={true}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.categoryBtn,
                  activeCategory === item && styles.categoryBtnActive,
                ]}
                onPress={() => setActive(item)}
              >
                <Text
                  style={[
                    styles.categoryText,
                    activeCategory === item && styles.categoryTextActive,
                  ]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </View>

      {/* Skill List */}
      {filtered.length === 0 ? (
        <Text style={styles.empty}>Belum ada skill di kategori ini</Text>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <SkillCard
              item={item}
              onPress={() => navigation.navigate('Detail', { skill: item, user })}
            />
          )}
        />
      )}
    </View>
  );
}

const createStyles = (colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  categoryWrapper: {
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  categoryScrollContainer: {
    height: 50,
  },
  categoryList: {
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  categoryBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 8,
  },
  categoryBtnActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  list: {
    padding: 15,
  },
  empty: {
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: 60,
    fontSize: 16,
  },
});
