import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { api } from '../api/client';
import { colors } from '../theme';

type MediaType = 'image' | 'video';

export default function AddListingScreen() {
  const [type, setType] = useState<MediaType>('image');
  const [asset, setAsset] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);

  async function pick() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: type === 'image' ? ['images'] : ['videos'],
      quality: 0.8,
    });
    if (!result.canceled) {
      setAsset(result.assets[0]);
    }
  }

  function reset() {
    setAsset(null);
    setTitle('');
    setDescription('');
    setContact('');
    setPrice('');
    setLocation('');
  }

  async function submit() {
    if (!asset) {
      Alert.alert('Media required', `Please choose ${type === 'image' ? 'an image' : 'a video'}.`);
      return;
    }
    if (!contact.trim()) {
      Alert.alert('Contact required', 'Please enter a contact number.');
      return;
    }

    const form = new FormData();
    form.append('type', type);
    form.append('title', title);
    form.append('description', description);
    form.append('contact', contact);
    if (price) form.append('price', price);
    if (location) form.append('location', location);

    const name = asset.fileName ?? `upload.${type === 'image' ? 'jpg' : 'mp4'}`;
    const mime = asset.mimeType ?? (type === 'image' ? 'image/jpeg' : 'video/mp4');
    // React Native FormData file shape
    form.append('media', { uri: asset.uri, name, type: mime } as unknown as Blob);

    setLoading(true);
    try {
      await api.post('/listings', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      Alert.alert('Submitted', 'Your listing was submitted and is pending admin approval.');
      reset();
    } catch {
      Alert.alert('Error', 'Could not upload listing. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.typeRow}>
        {(['image', 'video'] as MediaType[]).map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.typeBtn, type === t && styles.typeBtnActive]}
            onPress={() => {
              setType(t);
              setAsset(null);
            }}
          >
            <Ionicons
              name={t === 'image' ? 'image' : 'videocam'}
              size={18}
              color={type === t ? colors.white : colors.text}
            />
            <Text style={[styles.typeText, type === t && styles.typeTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.picker} onPress={pick}>
        {asset && type === 'image' ? (
          <Image source={{ uri: asset.uri }} style={styles.preview} />
        ) : asset ? (
          <View style={styles.previewPlaceholder}>
            <Ionicons name="videocam" size={40} color={colors.primary} />
            <Text style={styles.pickerHint}>Video selected</Text>
          </View>
        ) : (
          <View style={styles.previewPlaceholder}>
            <Ionicons name="cloud-upload-outline" size={40} color={colors.muted} />
            <Text style={styles.pickerHint}>Tap to choose {type}</Text>
          </View>
        )}
      </TouchableOpacity>

      <TextInput style={styles.input} placeholder="Title" value={title} onChangeText={setTitle} />
      <TextInput
        style={[styles.input, styles.textarea]}
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
      />
      <TextInput
        style={styles.input}
        placeholder="Price (optional)"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />
      <TextInput style={styles.input} placeholder="Location (optional)" value={location} onChangeText={setLocation} />
      <TextInput
        style={styles.input}
        placeholder="Contact number"
        keyboardType="phone-pad"
        value={contact}
        onChangeText={setContact}
      />

      <TouchableOpacity style={styles.button} onPress={submit} disabled={loading}>
        {loading ? <ActivityIndicator color={colors.white} /> : <Text style={styles.buttonText}>Post listing</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: colors.background },
  typeRow: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  typeBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  typeBtnActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  typeText: { textTransform: 'capitalize', color: colors.text, fontWeight: '600' },
  typeTextActive: { color: colors.white },
  picker: {
    height: 200,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
    backgroundColor: colors.card,
    overflow: 'hidden',
    marginBottom: 14,
  },
  preview: { width: '100%', height: '100%' },
  previewPlaceholder: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  pickerHint: { color: colors.muted },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
  textarea: { height: 90, textAlignVertical: 'top' },
  button: { backgroundColor: colors.primary, padding: 14, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: colors.white, fontWeight: '700', fontSize: 16 },
});
