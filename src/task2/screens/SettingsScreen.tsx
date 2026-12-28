import React from 'react';
import ScreenCard from '../components/ScreenCard';

export default function SettingsScreen() {
  return (
    <ScreenCard
      badge="TAB 3"
      iconName="settings"
      screenName="Settings Screen"
      message="Welcome to Settings Screen"
      subtitle="Manage app preferences, notifications, and display options here."
    />
  );
}