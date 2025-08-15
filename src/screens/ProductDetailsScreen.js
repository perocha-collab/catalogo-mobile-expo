import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { fetchProductById } from '../services/api';
import { colors, spacing, radius } from '../theme';

const toBRL = n =>
  (typeof Intl !== 'undefined' && Intl.NumberFormat)
    ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(n))
    : `R$ ${Number(n).toFixed(2).replace('.', ',')}`;

export default function ProductDetailsScreen({ route }) {
  const { id } = route.params;
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setError(null);
        const p = await fetchProductById(id);
        setProduct(p);
      } catch (e) {
        setError(e.message || 'Falha ao carregar produto.');
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <ActivityIndicator style={{ marginTop: 20 }} />;
  if (error) return <Text style={{ color: colors.danger, textAlign: 'center', marginTop: 20 }}>{error}</Text>;
  if (!product) return null;

  const price = Number(product.price);
  const discount = Number(product.discountPercentage || 0);
  const original = discount > 0 ? price / (1 - discount / 100) : null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: product.thumbnail || product.images?.[0] }} style={styles.image} />
      <Text style={styles.title}>{product.title}</Text>
      <Text style={styles.brand}>{product.brand}</Text>

      <View style={styles.priceRow}>
        <Text style={styles.price}>{toBRL(price)}</Text>
        {original && <Text style={styles.oldPrice}>{toBRL(original)}</Text>}
        {discount > 0 && <Text style={styles.discount}>(-{discount.toFixed(1)}%)</Text>}
      </View>

      <Text style={styles.description}>{product.description}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.xl, backgroundColor: '#fff' },
  image: { width: '100%', height: 300, borderRadius: radius.lg, backgroundColor: '#eee', marginBottom: spacing.lg },
  title: { fontSize: 22, fontWeight: '800', color: '#111827' },
  brand: { fontSize: 14, color: colors.muted, marginTop: 4, marginBottom: 8 },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: spacing.md },
  price: { fontSize: 20, fontWeight: '800', color: '#E11D48' },
  oldPrice: { fontSize: 14, color: '#6B7280', textDecorationLine: 'line-through' },
  discount: { fontSize: 14, color: '#6B7280' },
  description: { fontSize: 16, lineHeight: 22, color: '#111827' },
});
