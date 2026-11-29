
import React, { useCallback, useEffect, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Alert,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../manager/theme';
import { getReportSummary } from './reportService';

const PERIODS = [
  { label: 'Daily', value: 'daily' },
  { label: 'Weekly', value: 'weekly' },
  { label: 'Monthly', value: 'monthly' },
];

const EMPTY_REPORT = {
  totalInspections: 0,
  completed: 0,
  pending: 0,
  rejected: 0,
  totalDamaged: 0,
  totalMissing: 0,
};

export default function ManagerReportsScreen({ navigation }) {
  const [period, setPeriod] = useState('monthly');
  const [report, setReport] = useState(EMPTY_REPORT);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadReport = useCallback(async () => {
    try {
      const data = await getReportSummary(period);
      setReport(data);
    } catch (error) {
      console.error('Report loading failed:', error);
      Alert.alert(
        'Reports Error',
        'Unable to load report data. Please try again.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [period]);

  useEffect(() => {
    loadReport();
  }, [loadReport]);

  const statistics = [
    {
      label: 'Total Inspections',
      value: report.totalInspections,
      icon: 'clipboard-outline',
      color: colors.primary,
      background: colors.primaryLight,
    },
    {
      label: 'Completed',
      value: report.completed,
      icon: 'checkmark-circle-outline',
      color: colors.successText,
      background: colors.successBg,
    },
    {
      label: 'Pending',
      value: report.pending,
      icon: 'time-outline',
      color: colors.issueText,
      background: colors.pendingBg,
    },
    {
      label: 'Rejected',
      value: report.rejected,
      icon: 'close-circle-outline',
      color: colors.rejectText,
      background: colors.rejectBg,
    },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        contentContainerStyle={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadReport();
            }}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons
              name="arrow-back"
              size={23}
              color={colors.text}
            />
          </TouchableOpacity>

          <View style={styles.headerText}>
            <Text style={styles.title}>Reports</Text>
            <Text style={styles.subtitle}>
              Warehouse inspection overview
            </Text>
          </View>
        </View>

        {/* Date filter */}
        <Text style={styles.sectionTitle}>Report Period</Text>

        <View style={styles.periodContainer}>
          {PERIODS.map((item) => (
            <TouchableOpacity
              key={item.value}
              style={[
                styles.periodButton,
                period === item.value && styles.periodButtonActive,
              ]}
              onPress={() => {
                setLoading(true);
                setPeriod(item.value);
              }}
            >
              <Text
                style={[
                  styles.periodText,
                  period === item.value && styles.periodTextActive,
                ]}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Inspection summary */}
        <Text style={styles.sectionTitle}>Inspection Summary</Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color={colors.primary}
            style={styles.loader}
          />
        ) : (
          <>
            <View style={styles.grid}>
              {statistics.map((item) => (
                <View key={item.label} style={styles.card}>
                  <View
                    style={[
                      styles.iconContainer,
                      { backgroundColor: item.background },
                    ]}
                  >
                    <Ionicons
                      name={item.icon}
                      size={23}
                      color={item.color}
                    />
                  </View>

                  <Text style={styles.statValue}>
                    {item.value}
                  </Text>

                  <Text style={styles.statLabel}>
                    {item.label}
                  </Text>
                </View>
              ))}
            </View>

            {/* Inventory issues */}
            <Text style={styles.sectionTitle}>
              Inventory Issues
            </Text>

            <View style={styles.issueCard}>
              <View style={styles.issueRow}>
                <View style={styles.issueIcon}>
                  <Ionicons
                    name="alert-circle-outline"
                    size={23}
                    color="#DC2626"
                  />
                </View>

                <View style={styles.issueInfo}>
                  <Text style={styles.issueLabel}>
                    Damaged Items
                  </Text>
                  <Text style={styles.issueDescription}>
                    Total damaged quantity recorded
                  </Text>
                </View>

                <Text style={styles.issueValue}>
                  {report.totalDamaged}
                </Text>
              </View>

              <View style={styles.separator} />

              <View style={styles.issueRow}>
                <View style={styles.missingIcon}>
                  <Ionicons
                    name="cube-outline"
                    size={23}
                    color="#EA580C"
                  />
                </View>

                <View style={styles.issueInfo}>
                  <Text style={styles.issueLabel}>
                    Missing Items
                  </Text>
                  <Text style={styles.issueDescription}>
                    Total missing quantity recorded
                  </Text>
                </View>

                <Text style={styles.issueValue}>
                  {report.totalMissing}
                </Text>
              </View>
            </View>
          </>
        )}

        <Text style={styles.footer}>
          Report data is calculated from existing inspection records.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: 18,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 26,
  },
  backButton: {
    marginRight: 14,
    padding: 5,
  },
  headerText: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 13,
    marginTop: 12,
  },
  periodContainer: {
    flexDirection: 'row',
    backgroundColor: '#E5EEE7',
    borderRadius: 12,
    padding: 4,
    marginBottom: 12,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 11,
    alignItems: 'center',
    borderRadius: 9,
  },
  periodButtonActive: {
    backgroundColor: colors.primary,
  },
  periodText: {
    color: colors.text,
    fontWeight: '600',
    fontSize: 13,
  },
  periodTextActive: {
    color: '#FFFFFF',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#DDE8DF',
  },
  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statValue: {
    fontSize: 27,
    fontWeight: '800',
    color: colors.text,
    marginTop: 10,
  },
  statLabel: {
    fontSize: 13,
    color: colors.muted,
    marginTop: 4,
  },
  issueCard: {
    backgroundColor: colors.card,
    borderRadius: 15,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#DDE8DF',
  },
  issueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
  },
  issueIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FEF2F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  missingIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#FFF7ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  issueInfo: {
    flex: 1,
  },
  issueLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
  },
  issueDescription: {
    fontSize: 11,
    color: colors.muted,
    marginTop: 4,
  },
  issueValue: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.text,
    marginLeft: 8,
  },
  separator: {
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  loader: {
    marginVertical: 45,
  },
  footer: {
    fontSize: 11,
    color: colors.muted,
    textAlign: 'center',
    marginTop: 24,
  },
});
