import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useState } from 'react';
import { Bell, Shield, CircleHelp as HelpCircle, MessageSquare, Star, LogOut, ChevronRight, Smartphone, Globe, Lock, Download } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  // Inside Settings component
const router = useRouter();

const handleSignOut = () => {
  // Clear session or auth tokens here
  router.replace('/auth/welcome'); // Redirect to welcome page
};

  const settingsSections = [
    {
      title: 'Account',
      items: [
        { icon: Lock, label: 'Privacy & Security', action: 'privacy' },
        { icon: Bell, label: 'Notifications', action: 'toggle', value: notifications, setter: setNotifications },
        { icon: Smartphone, label: 'App Preferences', action: 'preferences' },
      ]
    },
    {
      title: 'Content',
      items: [
        { icon: Download, label: 'Auto-Save Templates', action: 'toggle', value: autoSave, setter: setAutoSave },
        { icon: Globe, label: 'Language', action: 'language' },
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help Center', action: 'help' },
        { icon: MessageSquare, label: 'Contact Support', action: 'contact' },
        { icon: Star, label: 'Rate App', action: 'rate' },
      ]
    },
    {
      title: 'Legal',
      items: [
        { icon: Shield, label: 'Terms of Service', action: 'terms' },
        { icon: Shield, label: 'Privacy Policy', action: 'privacy-policy' },
      ]
    }
  ];

  const handleSettingPress = (action: string) => {
    switch (action) {
      case 'privacy':
        console.log('Open Privacy & Security');
        break;
      case 'preferences':
        console.log('Open App Preferences');
        break;
      case 'language':
        console.log('Open Language Settings');
        break;
      case 'help':
        console.log('Open Help Center');
        break;
      case 'contact':
        console.log('Open Contact Support');
        break;
      case 'rate':
        console.log('Open App Rating');
        break;
      case 'terms':
        console.log('Open Terms of Service');
        break;
      case 'privacy-policy':
        console.log('Open Privacy Policy');
        break;
      default:
        break;
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      {/* App Info */}
      <View style={styles.appInfoSection}>
        <Text style={styles.appName}>Political Campaign Pro</Text>
        <Text style={styles.appVersion}>Version 1.0.0</Text>
      </View>

      {/* Settings Sections */}
      {settingsSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          <View style={styles.settingsGroup}>
            {section.items.map((item, itemIndex) => (
              <TouchableOpacity
                key={itemIndex}
                style={[
                  styles.settingItem,
                  itemIndex === section.items.length - 1 && styles.lastSettingItem
                ]}
                onPress={() => item.action !== 'toggle' && handleSettingPress(item.action)}
              >
                <View style={styles.settingLeft}>
                  <View style={styles.settingIcon}>
                    <item.icon size={20} color="#6B7280" />
                  </View>
                  <Text style={styles.settingLabel}>{item.label}</Text>
                </View>
                
                <View style={styles.settingRight}>
                  {item.action === 'toggle' ? (
                    <Switch
                      value={item.value}
                      onValueChange={item.setter}
                      trackColor={{ false: '#E5E7EB', true: '#BFDBFE' }}
                      thumbColor={item.value ? '#1E40AF' : '#F3F4F6'}
                    />
                  ) : (
                    <ChevronRight size={16} color="#9CA3AF" />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}

      {/* Logout Button */}
      <View style={styles.logoutSection}>
      <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
  <LogOut size={20} color="#DC2626" />
  <Text style={styles.logoutText}>Sign Out</Text>
</TouchableOpacity>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  appInfoSection: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#FFFFFF',
  },
  appName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  appVersion: {
    fontSize: 14,
    color: '#6B7280',
  },
  section: {
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  settingsGroup: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  lastSettingItem: {
    borderBottomWidth: 0,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingLabel: {
    fontSize: 16,
    color: '#1F2937',
    flex: 1,
  },
  settingRight: {
    marginLeft: 12,
  },
  logoutSection: {
    padding: 20,
    marginTop: 20,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FCA5A5',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
  },
  bottomSpacer: {
    height: 100,
  },
});