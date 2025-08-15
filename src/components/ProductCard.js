import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

const toBRL = n =>
  (typeof Intl !== 'undefined' && Intl.NumberFormat)
    ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(n))
    : `R$ ${Number(n).toFixed(2).replace('.', ',')}`;

export default function ProductCard({ item, onPress }) {
  const price = Number(item.price);
  const discount = Number(item.discountPercentage || 0);
  const original = discount > 0 ? price / (1 - discount / 100) : null;

  return (
    <Pressable onPress={onPress} style={styles.card}>
      <Image source={{ uri: item.thumbnail || item.images?.[0] }} style={styles.image} />
      <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
      <View style={styles.row}>
        <Text style={styles.price}>{toBRL(price)}</Text>
        {original && <Text style={styles.oldPrice}>{toBRL(original)}</Text>}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    borderWidth: 1, borderColor: '#E5E7EB',
    padding: 10,
    flex: 1,
  },
  image: { width: '100%', aspectRatio: 1, borderRadius: 10, backgroundColor: '#eee', marginBottom: 8 },
  title: { fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  price: { fontSize: 14, fontWeight: '800', color: '#E11D48' }, // vermelho
  oldPrice: { fontSize: 12, color: '#6B7280', textDecorationLine: 'line-through' },
});
