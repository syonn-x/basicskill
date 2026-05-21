import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import axios from '../services/axios';
import SkillCard from '../components/SkillCard';
import Loading from '../components/Loading';
import { useTheme } from '../context/ThemeContext';

export default function SearchScreen({ navigation, route }) {
  const user = route?.params?.user || null;
  const { colors } = useTheme();
  const [query, setQuery]     = useState('');
  const [allSkills, setAll]   = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSkills();
  }, []);

  useEffect(() => {
    if (query.trim() === '') {
      setResults(allSkills);
    } else {
      const filtered = allSkills.filter(
        (s) =>
          s.title?.toLowerCase().includes(query.toLowerCase()) ||
          s.category?.toLowerCase().includes(query.toLowerCase()) ||
          s.description?.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    }
  }, [query, allSkills]);

  const fetchSkills = async () => {
    try {
      const res = await axios.get('/getSkill.php');
      setAll(res.data);
      setResults(res.data);
    } catch (e) {
      console.log('SearchScreen error:', e.message);
    } finally {
      setLoading(false);
    }
  };

  const clearSearch = () => {
    setQuery('');
  };

  if (loading) return <Loading />;

  const styles = createStyles(colors);

  return (
    <View style={styles.container}>
      {/* Search Header */}
      <View style={styles.searchHeader}>
        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            placeholder="Cari skill, kategori, atau topik..."
            style={styles.input}
            value={query}
            onChangeText={setQuery}
            autoCapitalize="none"
            placeholderTextColor={colors.textTertiary}
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={clearSearch} style={styles.clearBtn}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
        
        {query.length > 0 && (
          <Text style={styles.resultCount}>
            {results.length} skill ditemukan
          </Text>
        )}
      </View>

      {/* Results */}
      {results.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyEmoji}>🔎</Text>
          <Text style={styles.emptyTitle}>Skill tidak ditemukan</Text>
          <Text style={styles.emptyText}>
            Coba kata kunci lain atau jelajahi kategori yang tersedia
          </Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <SkillCard
              item={item}
              onPress={() => navigation.navigate('Detail', { skill: item, user })}
            />
          )}
          showsVerticalScrollIndicator={false}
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
  searchHeader: {
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    elevation: 2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 15,
    color: colors.text,
  },
  clearBtn: {
    padding: 4,
  },
  clearIcon: {
    fontSize: 16,
    color: colors.textTertiary,
  },
  resultCount: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 10,
    fontWeight: '500',
  },
  list: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
