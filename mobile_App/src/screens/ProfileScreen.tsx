import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { ProfileStackParamList } from '../navigation/types';
import { colors } from '../theme';

type Props = NativeStackScreenProps<ProfileStackParamList, 'ProfileHome'>;

export default function ProfileScreen({ navigation }: Props) {
  const { user, logout, refresh } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [contact, setContact] = useState(user?.contact ?? '');
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    try {
      await api.put('/profile', { name, contact });
      await refresh();
      setEditing(false);
    } catch {
      Alert.alert('Error', 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.headerCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{(user?.name ?? 'U').charAt(0).toUpperCase()}</Text>
        </View>
        {editing ? (
          <>
            <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="Name" />
            <TextInput
              style={styles.input}
              value={contact}
              onChangeText={setContact}
              placeholder="Contact"
              keyboardType="phone-pad"
            />
            <View style={styles.row}>
              <TouchableOpacity style={[styles.smallBtn, styles.primaryBtn]} onPress={save} disabled={saving}>
                <Text style={styles.smallBtnText}>{saving ? 'Saving...' : 'Save'}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.smallBtn, styles.grayBtn]} onPress={() => setEditing(false)}>
                <Text style={styles.smallBtnText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <>
            <Text style={styles.name}>{user?.name}</Text>
            <Text style={styles.muted}>{user?.email}</Text>
            <Text style={styles.muted}>{user?.contact ?? 'No contact set'}</Text>
            <TouchableOpacity style={[styles.smallBtn, styles.primaryBtn]} onPress={() => setEditing(true)}>
              <Ionicons name="create-outline" size={16} color={colors.white} />
              <Text style={styles.smallBtnText}>Edit profile</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      <MenuItem icon="albums-outline" label="My Listings" onPress={() => navigation.navigate('MyListings')} />
      <MenuItem icon="heart-outline" label="Wishlist" onPress={() => navigation.navigate('Wishlist')} />
      <MenuItem icon="pricetags-outline" label="Packages" onPress={() => navigation.navigate('Packages')} />

      <TouchableOpacity style={styles.logout} onPress={() => logout()}>
        <Ionicons name="log-out-outline" size={18} color="#b42318" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function MenuItem({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Ionicons name={icon} size={22} color={colors.text} />
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={20} color={colors.muted} style={{ marginLeft: 'auto' }} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: colors.background, flexGrow: 1 },
  headerCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  avatarText: { color: colors.white, fontWeight: '800', fontSize: 28 },
  name: { fontSize: 20, fontWeight: '700', color: colors.text },
  muted: { color: colors.muted, marginTop: 2 },
  input: {
    width: '100%',
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 10,
    marginTop: 8,
  },
  row: { flexDirection: 'row', gap: 10, marginTop: 12 },
  smallBtn: {
    flexDirection: 'row',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  primaryBtn: { backgroundColor: colors.primary },
  grayBtn: { backgroundColor: colors.muted },
  smallBtnText: { color: colors.white, fontWeight: '600' },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuLabel: { fontSize: 15, color: colors.text },
  logout: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 14,
    marginTop: 8,
  },
  logoutText: { color: '#b42318', fontWeight: '600' },
});
