import React, { useState, useEffect } from "react";
import { View, Switch, Text, StyleSheet } from "react-native";
import { STORAGE_KEYS, set as storageSet, get as storageGet } from "../../../lib/storage";


const AppCard = ({ title, subtitle, right }: any) => (
  <View style={styles.card}>
    <View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
    {right}
  </View>
);

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Load saved values on mount
  useEffect(() => {
    const loadSettings = async () => {
      const storedNotifications = await storageGet(STORAGE_KEYS.NOTIFICATIONS);
      if (storedNotifications !== null) setNotifications(storedNotifications);

      const storedTheme = await storageGet(STORAGE_KEYS.THEME);
      if (storedTheme !== null) setDarkMode(storedTheme);
    };
    loadSettings();
  }, []);

  // Handlers
  const handleNotificationsToggle = async () => {
    const newValue = !notifications;
    setNotifications(newValue);
    await storageSet(STORAGE_KEYS.NOTIFICATIONS, newValue);
  };

  const handleDarkModeToggle = async () => {
    const newValue = !darkMode;
    setDarkMode(newValue);
    await storageSet(STORAGE_KEYS.THEME, newValue);
  };

  return (
    <View style={{ flex: 1, padding: 16 }}>
      {/* Notifications toggle */}
      <AppCard
        title="Notifications"
        subtitle="Enable notifications"
        right={<Switch value={notifications} onValueChange={handleNotificationsToggle} />}
      />
      <Text style={styles.storedText}>Stored: {notifications ? "true" : "false"}</Text>

      {/* Dark Mode toggle */}
      <AppCard
        title="Dark Mode"
        subtitle="Use dark theme"
        right={<Switch value={darkMode} onValueChange={handleDarkModeToggle} />}
      />
      <Text style={styles.storedText}>Stored: {darkMode ? "true" : "false"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    marginVertical: 8,
    backgroundColor: "#f0f0f0",
    borderRadius: 8,
  },
  title: { fontSize: 16, fontWeight: "bold" },
  subtitle: { fontSize: 14, color: "gray" },
  storedText: { marginLeft: 8, marginBottom: 8, color: "gray" },
});