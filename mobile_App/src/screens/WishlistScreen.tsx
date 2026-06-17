import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { api, Listing } from '../api/client';
import ListingCard from '../components/ListingCard';
import { colors } from '../theme';

export default function WishlistScreen() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get<Listing[]>('/wishlist');
      setListings(data);
    } catch {
      setListings([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  async function toggle(listing: Listing) {
    try {
      await api.post(`/wishlist/${listing.id}`);
      setListings((prev) => prev.filter((l) => l.id !== listing.id));
    } catch {
      // ignore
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
      data={listings}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => (
        <ListingCard listing={item} wishlisted onToggleWishlist={toggle} />
      )}
      ListEmptyComponent={
        <View style={styles.center}>
          <Text style={styles.empty}>Your wishlist is empty.</Text>
        </View>
      }
      contentContainerStyle={listings.length === 0 ? { flex: 1 } : undefined}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  empty: { color: colors.muted },
});
