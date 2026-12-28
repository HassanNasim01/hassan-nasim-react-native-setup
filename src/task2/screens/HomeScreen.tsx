import React from 'react';
import ScreenCard from '../components/ScreenCard';

export default function HomeScreen() {
  return (
    <ScreenCard
      badge="TAB 1"
      iconName="home"
      screenName="Home Screen"
      message="Welcome to Home Screen"
      subtitle="Use the bottom navigation bar to switch between Profile, Settings, and About."
    />
  );
}