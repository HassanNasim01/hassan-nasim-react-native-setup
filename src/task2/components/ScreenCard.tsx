import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface ScreenCardProps {
  badge: string;
  iconName: string;
  screenName: string;
  message: string;
  subtitle: string;
}

export default function ScreenCard({
  badge,
  iconName,
  screenName,
  message,
  subtitle,
}: ScreenCardProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.iconBox}>
          <Icon name={iconName} size={36} color="#2DD4BF" />
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>{badge}</Text>
        </View>

        <Text style={styles.screenName}>{screenName}</Text>
        <Text style={styles.message}>{message}</Text>

        <View style={styles.divider} />

        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0E1117',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  card: {
    width: '100%',
    backgroundColor: '#161B22',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#26303D',
    paddingVertical: 36,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  iconBox: {
    width: 78,
    height: 78,
    borderRadius: 22,
    backgroundColor: '#132A2E',
    borderWidth: 1.5,
    borderColor: '#14B8A6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: '#0E1117',
    borderWidth: 1,
    borderColor: '#26303D',
    marginBottom: 14,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#14B8A6',
    letterSpacing: 1.2,
  },
  screenName: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F1F5F9',
    textAlign: 'center',
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2DD4BF',
    textAlign: 'center',
  },
  divider: {
    width: '60%',
    height: 1,
    backgroundColor: '#26303D',
    marginVertical: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 21,
  },
});