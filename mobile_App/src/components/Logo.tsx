import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';

export default function Logo() {
  return (
    <View style={styles.wrap}>
      <Ionicons name="home" size={20} color={colors.primary} />
      <Text style={styles.text}>RealEstate Reels</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  text: { fontSize: 18, fontWeight: '800', color: colors.primary },
});
