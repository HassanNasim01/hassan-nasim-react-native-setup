import React from 'react';
import ScreenCard from '../components/ScreenCard';

export default function AboutScreen() {
  return (
    <ScreenCard
      badge="TAB 4"
      iconName="information-circle"
      screenName="About Screen"
      message="Welcome to About Screen"
      subtitle="Assignment 3 Task 2 — Built with React Navigation Bottom Tabs and Ionicons."
    />
  );
}