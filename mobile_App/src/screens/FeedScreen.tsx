import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { api, Listing } from '../api/client';
import ListingCard from '../components/ListingCard';
import { colors } from '../theme';

export default function FeedScreen({ type }: { type: 'image' | 'video' }) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get(`/listings?type=${type}`);
      setListings(data.data ?? data);
    } catch {
      setListings([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [type]);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleWishlist(listing: Listing) {
    try {
      await api.post(`/wishlist/${listing.id}`);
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
      renderItem={({ item }) => <ListingCard listing={item} onToggleWishlist={toggleWishlist} />}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => {
            setRefreshing(true);
            load();
          }}
          tintColor={colors.primary}
        />
      }
      ListEmptyComponent={
        <View style={styles.center}>
          <Text style={styles.empty}>No {type} listings yet. Pull to refresh.</Text>
        </View>
      }
      contentContainerStyle={listings.length === 0 ? { flex: 1 } : undefined}
    />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  empty: { color: colors.muted, textAlign: 'center' },
});
