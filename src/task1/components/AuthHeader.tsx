import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';

interface AuthHeaderProps {
  onBackPress: () => void;
  badge?: string;
}

export default function AuthHeader({ onBackPress, badge }: AuthHeaderProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={onBackPress}
        style={styles.backButton}
        activeOpacity={0.8}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        accessibilityLabel="Go back">
        <View style={styles.chevron} />
      </TouchableOpacity>

      {badge ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 14,
    paddingBottom: 12,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#161B22',
    borderWidth: 1,
    borderColor: '#26303D',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chevron: {
    width: 11,
    height: 11,
    marginLeft: 4,
    borderLeftWidth: 2.5,
    borderBottomWidth: 2.5,
    borderColor: '#2DD4BF',
    transform: [{ rotate: '45deg' }],
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#132A2E',
    borderWidth: 1,
    borderColor: '#1F4F4A',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2DD4BF',
    letterSpacing: 1,
  },
});