import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { Settings, Globe, Database, RefreshCw, Info, CheckCircle2 } from 'lucide-react-native';
import { COLORS, LANGUAGES } from '../../constants/Config';
import { chatService } from '../../services/api';

export default function SettingsScreen() {
  const [syncing, setSyncing] = useState(false);
  const [stats, setStats] = useState<any>(null);
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [selectedDataSource, setSelectedDataSource] = useState('All');

  const fetchStats = async () => {
    try {
      const data = await chatService.getStats();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const handleSync = async () => {
    setSyncing(true);
    try {
      const result = await chatService.syncLivePlanes();
      Alert.alert(
        'Sync Successful',
        `Synced ${result.live_planes} aircraft and created ${result.materialized_flights} flights.`
      );
      fetchStats();
    } catch (error) {
      Alert.alert('Sync Failed', 'Could not sync with OpenSky Network.');
    } finally {
      setSyncing(false);
    }
  };

  const renderSection = (title: string, icon: React.ReactNode, children: React.ReactNode) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        {icon}
        <Text style={styles.sectionTitle}>{title}</Text>
      </View>
      <View style={styles.sectionContent}>{children}</View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Settings size={24} color={COLORS.primary} />
        <Text style={styles.headerTitle}>Settings & Data</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderSection(
          'Language Preferences',
          <Globe size={20} color={COLORS.primary} />,
          <View style={styles.languageGrid}>
            {LANGUAGES.map((lang) => (
              <TouchableOpacity
                key={lang}
                style={[
                  styles.languageChip,
                  selectedLanguage === lang && styles.activeChip,
                ]}
                onPress={() => setSelectedLanguage(lang)}
              >
                <Text
                  style={[
                    styles.chipText,
                    selectedLanguage === lang && styles.activeChipText,
                  ]}
                >
                  {lang}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {renderSection(
          'Data Source',
          <Database size={20} color={COLORS.primary} />,
          <View style={styles.dataSourceContainer}>
            {['All', 'Live Only', 'Fake Only'].map((source) => (
              <TouchableOpacity
                key={source}
                style={[
                  styles.sourceButton,
                  selectedDataSource === source && styles.activeSourceButton,
                ]}
                onPress={() => setSelectedDataSource(source)}
              >
                <Text
                  style={[
                    styles.sourceText,
                    selectedDataSource === source && styles.activeSourceText,
                  ]}
                >
                  {source}
                </Text>
                {selectedDataSource === source && (
                  <CheckCircle2 size={16} color={COLORS.card} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}

        {renderSection(
          'System Status',
          <RefreshCw size={20} color={COLORS.primary} />,
          <View style={styles.statsCard}>
            <View style={styles.statRow}>
              <Text style={styles.statLabel}>Available Flights</Text>
              <Text style={styles.statValue}>{stats?.flight_count || '0'}</Text>
            </View>
            <View style={styles.divider} />
            <TouchableOpacity
              style={[styles.syncButton, syncing && styles.disabledButton]}
              onPress={handleSync}
              disabled={syncing}
            >
              {syncing ? (
                <ActivityIndicator color={COLORS.card} size="small" />
              ) : (
                <>
                  <RefreshCw size={18} color={COLORS.card} />
                  <Text style={styles.syncButtonText}>Sync Live Planes</Text>
                </>
              )}
            </TouchableOpacity>
            <Text style={styles.syncNote}>
              Fetches real-time aircraft data from OpenSky Network.
            </Text>
          </View>
        )}

        <View style={styles.footer}>
          <Info size={16} color={COLORS.textSecondary} />
          <Text style={styles.footerText}>
            Flight Recovery Assistant v1.0.0{'\n'}Built for Hackathon
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: COLORS.card,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  languageGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  languageChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: 13,
    color: COLORS.text,
    fontWeight: '500',
  },
  activeChipText: {
    color: COLORS.card,
  },
  dataSourceContainer: {
    gap: 10,
  },
  sourceButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  activeSourceButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  sourceText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
  },
  activeSourceText: {
    color: COLORS.card,
  },
  statsCard: {
    gap: 15,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: COLORS.text,
  },
  divider: {
    height: 1,
    backgroundColor: '#f1f5f9',
  },
  syncButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  disabledButton: {
    opacity: 0.7,
  },
  syncButtonText: {
    color: COLORS.card,
    fontSize: 15,
    fontWeight: '700',
  },
  syncNote: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  footer: {
    paddingVertical: 30,
    alignItems: 'center',
    gap: 8,
  },
  footerText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
  },
});
