import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { api, Package } from '../api/client';
import { colors } from '../theme';

export default function PackagesScreen() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get<Package[]>('/packages');
        setPackages(data);
      } catch {
        setPackages([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function buy(pkg: Package) {
    setBuying(pkg.id);
    try {
      await api.post(`/packages/${pkg.id}/purchase`);
      Alert.alert('Success', `You purchased the ${pkg.name} package.`);
    } catch {
      Alert.alert('Error', 'Payment failed. Please try again.');
    } finally {
      setBuying(null);
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <FlatList
      data={packages}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Text style={styles.name}>{item.name}</Text>
          {!!item.description && <Text style={styles.desc}>{item.description}</Text>}
          <Text style={styles.price}>₹ {Number(item.price).toLocaleString()}</Text>
          <Text style={styles.meta}>
            {item.listing_limit} listings · {item.duration_days} days
          </Text>
          <TouchableOpacity style={styles.button} onPress={() => buy(item)} disabled={buying === item.id}>
            {buying === item.id ? (
              <ActivityIndicator color={colors.white} />
            ) : (
              <Text style={styles.buttonText}>Buy package</Text>
            )}
          </TouchableOpacity>
        </View>
      )}
      ListEmptyComponent={
        <View style={styles.center}>
          <Text style={styles.empty}>No packages available.</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  empty: { color: colors.muted },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  name: { fontSize: 18, fontWeight: '700', color: colors.text },
  desc: { color: colors.muted, marginTop: 4 },
  price: { color: colors.primary, fontWeight: '800', fontSize: 20, marginTop: 8 },
  meta: { color: colors.muted, marginTop: 2 },
  button: { backgroundColor: colors.primary, padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 12 },
  buttonText: { color: colors.white, fontWeight: '700' },
});
