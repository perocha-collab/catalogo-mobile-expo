// src/screens/CategoryScreen.js
import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { fetchProductsByCategory } from '../services/api';
import ProductCard from '../components/ProductCard';
import { colors, spacing, radius } from '../theme';

const LABELS = {
  // Masculino
  'mens-shirts': 'Camisas',
  'mens-shoes': 'Sapatos',
  'mens-watches': 'Relógios',
  // Feminino
  'womens-dresses': 'Vestidos',
  'womens-shoes': 'Sapatos',
  'womens-watches': 'Relógios',
};

export default function CategoryScreen({ categories = [] }) {
  const navigation = useNavigation();

  // Constrói as tabs a partir do que veio do TopTab
  const tabs = useMemo(() => {
    return categories.map((slug) => ({
      slug,
      label: LABELS[slug] ?? slug,
    }));
    // stringify evita re-render desnecessário e captura mudança de array
  }, [JSON.stringify(categories)]);

  // Categoria ativa sempre acompanha a 1ª do array ao trocar de aba (M/F)
  const [cat, setCat] = useState(tabs[0]?.slug ?? '');
  useEffect(() => {
    setCat(tabs[0]?.slug ?? '');
  }, [JSON.stringify(tabs)]);

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!cat) return;
    const controller = new AbortController();
    (async () => {
      try {
        setErr('');
        setLoading(true);
        const products = await fetchProductsByCategory(cat, { signal: controller.signal });
        setData(products);
      } catch (e) {
        if (e?.name !== 'CanceledError') {
          setData([]);
          setErr(e?.message || 'Falha ao carregar');
        }
      } finally {
        setLoading(false);
      }
    })();
    return () => controller.abort();
  }, [cat]);

  function renderChip({ item }) {
    const active = item.slug === cat;
    return (
      <TouchableOpacity
        onPress={() => setCat(item.slug)}
        style={[styles.chip, active && styles.chipActive]}
      >
        <Text
          style={[styles.chipText, active && styles.chipTextActive]}
          numberOfLines={1}
        >
          {item.label}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      {/* Chips — agora grandes/legíveis */}
      <FlatList
        horizontal
        data={tabs}
        keyExtractor={(i) => i.slug}
        renderItem={renderChip}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chips}
      />

      {/* Estados */}
      {loading && <ActivityIndicator style={{ marginTop: spacing.md }} />}
      {!!err && !loading && <Text style={styles.error}>{err}</Text>}
      {!loading && !err && data.length === 0 && (
        <Text style={styles.empty}>Sem produtos para esta categoria.</Text>
      )}

      {/* Grade */}
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        columnWrapperStyle={{ gap: spacing.sm }}
        contentContainerStyle={{
          gap: spacing.sm,
          paddingHorizontal: spacing.md,
          paddingBottom: spacing.xl,
          paddingTop: spacing.sm,
        }}
        renderItem={({ item }) => (
          <ProductCard
            item={item}
            onPress={() => navigation.navigate('ProductDetails', { id: item.id })}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },

  // Chips bem legíveis
  chips: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.md,
    paddingBottom: spacing.xs,
    gap: spacing.xs,
  },
  chip: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 999,
    paddingVertical: 11,
    paddingHorizontal: 20,
    minWidth: 120,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.text, fontSize: 16, fontWeight: '800' },
  chipTextActive: { color: '#fff' },

  error: { color: colors.danger, textAlign: 'center', marginTop: spacing.md },
  empty: { color: colors.muted, textAlign: 'center', marginTop: spacing.md },
});
