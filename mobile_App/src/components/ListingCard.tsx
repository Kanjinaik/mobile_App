import { Ionicons } from '@expo/vector-icons';
import { useVideoPlayer, VideoView } from 'expo-video';
import React, { useState } from 'react';
import { Image, Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Listing } from '../api/client';
import { mediaUrl } from '../config';
import { colors } from '../theme';

type Props = {
  listing: Listing;
  wishlisted?: boolean;
  onToggleWishlist?: (listing: Listing) => void;
  onDelete?: (listing: Listing) => void;
};

function VideoMedia({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri, (p) => {
    p.loop = true;
  });
  return <VideoView style={styles.media} player={player} contentFit="cover" nativeControls />;
}

export default function ListingCard({ listing, wishlisted, onToggleWishlist, onDelete }: Props) {
  const [liked, setLiked] = useState(!!wishlisted);
  const uri = mediaUrl(listing.media_url ?? listing.media_path);

  function toggle() {
    setLiked((v) => !v);
    onToggleWishlist?.(listing);
  }

  function call() {
    Linking.openURL(`tel:${listing.contact}`);
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {(listing.user?.name ?? 'U').charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.username}>{listing.user?.name ?? 'User'}</Text>
          {!!listing.location && <Text style={styles.location}>{listing.location}</Text>}
        </View>
        {onDelete && (
          <TouchableOpacity onPress={() => onDelete(listing)}>
            <Ionicons name="trash-outline" size={22} color={colors.muted} />
          </TouchableOpacity>
        )}
      </View>

      {listing.type === 'video' && uri ? (
        <VideoMedia uri={uri} />
      ) : (
        <Image source={{ uri }} style={styles.media} resizeMode="cover" />
      )}

      <View style={styles.actions}>
        {onToggleWishlist && (
          <TouchableOpacity onPress={toggle} style={styles.actionBtn}>
            <Ionicons
              name={liked ? 'heart' : 'heart-outline'}
              size={26}
              color={liked ? colors.primary : colors.text}
            />
          </TouchableOpacity>
        )}
        <View style={styles.statusPill}>
          <Text style={styles.statusText}>{listing.status}</Text>
        </View>
      </View>

      <View style={styles.body}>
        {!!listing.title && <Text style={styles.title}>{listing.title}</Text>}
        {!!listing.price && <Text style={styles.price}>₹ {Number(listing.price).toLocaleString()}</Text>}
        {!!listing.description && <Text style={styles.description}>{listing.description}</Text>}
        <TouchableOpacity style={styles.contactBtn} onPress={call}>
          <Ionicons name="call" size={16} color={colors.white} />
          <Text style={styles.contactText}>Contact: {listing.contact}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, marginBottom: 10, borderBottomWidth: 1, borderColor: colors.border },
  header: { flexDirection: 'row', alignItems: 'center', padding: 10, gap: 10 },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: colors.white, fontWeight: '700' },
  username: { fontWeight: '600', color: colors.text },
  location: { color: colors.muted, fontSize: 12 },
  media: { width: '100%', aspectRatio: 1, backgroundColor: '#eee' },
  actions: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingTop: 8, gap: 12 },
  actionBtn: {},
  statusPill: { marginLeft: 'auto', backgroundColor: '#f0f0f0', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2 },
  statusText: { fontSize: 11, color: colors.muted, textTransform: 'capitalize' },
  body: { padding: 10, gap: 4 },
  title: { fontWeight: '700', fontSize: 15, color: colors.text },
  price: { color: colors.primary, fontWeight: '700' },
  description: { color: colors.text },
  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primary,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 6,
  },
  contactText: { color: colors.white, fontWeight: '600' },
});
