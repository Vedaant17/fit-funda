import Header from '@/components/Header';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { FitnessCarousel } from '.';

// ─── Types ────────────────────────────────────────────────────────────────────

type CalendarState = {
  month: number; // 0-based
  year: number;
};

// ─── Constants ────────────────────────────────────────────────────────────────

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const DAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const DISTANCE_TOTAL = 62;
const DISTANCE_GOAL = 100;
const PROGRESS_PERCENT = 22;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getDaysInMonth(month: number, year: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(month: number, year: number): number {
  return new Date(year, month, 1).getDay();
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const MetricBanner = () => (
  <View style={styles.metricBanner}>
    <View style={styles.metricLeft}>
      <View style={styles.metricIcon}>
        <Text style={styles.metricIconText}>A</Text>
      </View>
      <View>
        <Text style={styles.metricTitle}>Distance Ran(kms)</Text>
        <Text style={styles.metricDate}>As of 15/03/2026</Text>
      </View>
    </View>
    <View style={styles.metricScore}>
      <Text style={styles.metricScoreText}>
        {DISTANCE_TOTAL}/{DISTANCE_GOAL}
      </Text>
    </View>
  </View>
);

const CalendarWidget = ({ state, onChange }: {
  state: CalendarState;
  onChange: (s: CalendarState) => void;
}) => {
  const { month, year } = state;
  const daysInMonth = getDaysInMonth(month, year);
  const firstDay = getFirstDayOfMonth(month, year);
  const daysInPrevMonth = getDaysInMonth(month - 1 < 0 ? 11 : month - 1, month - 1 < 0 ? year - 1 : year);

  // Build grid cells
  const cells: { day: number; type: 'prev' | 'curr' | 'next' }[] = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: daysInPrevMonth - i, type: 'prev' });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, type: 'curr' });
  }
  const remaining = 7 - (cells.length % 7);
  if (remaining < 7) {
    for (let d = 1; d <= remaining; d++) {
      cells.push({ day: d, type: 'next' });
    }
  }

  const goToPrev = () => {
    if (month === 0) onChange({ month: 11, year: year - 1 });
    else onChange({ month: month - 1, year });
  };

  const goToNext = () => {
    if (month === 11) onChange({ month: 0, year: year + 1 });
    else onChange({ month: month + 1, year });
  };

  const [selectedRange] = useState<{ start: number; end: number }>({ start: 9, end: 13 });

  const isRangeStart = (d: number) => d === selectedRange.start;
  const isRangeEnd = (d: number) => d === selectedRange.end;
  const isInRange = (d: number) => d >= selectedRange.start && d <= selectedRange.end;

  // Build rows of 7
  const rows: typeof cells[] = [];
  for (let i = 0; i < cells.length; i += 7) {
    rows.push(cells.slice(i, i + 7));
  }

  return (
    <View style={styles.calendarCard}>
      {/* Header */}
      <View style={styles.calendarHeader}>
        <TouchableOpacity onPress={goToPrev} style={styles.navBtn}>
          <Text style={styles.navArrow}>‹</Text>
        </TouchableOpacity>

        <View style={styles.calendarSelectors}>
          {/* Month selector (simplified display) */}
          <View style={styles.selectorBox}>
            <Text style={styles.selectorText}>{MONTHS[month]}</Text>
            <Text style={styles.selectorCaret}> ▾</Text>
          </View>
          {/* Year selector */}
          <View style={styles.selectorBox}>
            <Text style={styles.selectorText}>{year}</Text>
            <Text style={styles.selectorCaret}> ▾</Text>
          </View>
        </View>

        <TouchableOpacity onPress={goToNext} style={styles.navBtn}>
          <Text style={styles.navArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Day labels */}
      <View style={styles.dayLabelsRow}>
        {DAY_LABELS.map((label) => (
          <Text key={label} style={styles.dayLabel}>{label}</Text>
        ))}
      </View>

      {/* Date grid */}
      {rows.map((row, rowIdx) => (
        <View key={rowIdx} style={styles.weekRow}>
          {row.map((cell, colIdx) => {
            const isCurr = cell.type === 'curr';
            const start = isCurr && isRangeStart(cell.day);
            const end = isCurr && isRangeEnd(cell.day);
            const inRange = isCurr && isInRange(cell.day);

            return (
              <View
                key={colIdx}
                style={[
                  styles.dayCell,
                  inRange && !start && !end && styles.dayCellInRange,
                  start && styles.dayCellRangeStart,
                  end && styles.dayCellRangeEnd,
                ]}
              >
                <Text
                  style={[
                    styles.dayNumber,
                    !isCurr && styles.dayNumberFaded,
                    (start || end) && styles.dayNumberSelected,
                  ]}
                >
                  {cell.day}
                </Text>
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
};

const ProgressRing = ({ percent }: { percent: number }) => {
  // Simple arc representation using a styled view
  const circumference = 2 * Math.PI * 50;
  const strokeDash = (percent / 100) * circumference;

  return (
    <View style={styles.progressContainer}>
      <View style={styles.progressRingOuter}>
        {/* Background ring */}
        <View style={styles.progressRingBg} />
        {/* Foreground arc - simulated with a rotated border */}
        <View style={[styles.progressArc, {
          transform: [{ rotate: `${(percent / 100) * 360 - 90}deg` }],
        }]} />
        {/* Center label */}
        <View style={styles.progressCenter}>
          <Text style={styles.progressPercent}>{percent}%</Text>
          <Text style={styles.progressLabel}>out of</Text>
          <Text style={styles.progressPercent}>100%</Text>
        </View>
      </View>
    </View>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default function YourMetrics() {
  const [calendar, setCalendar] = useState<CalendarState>({ month: 8, year: 2025 }); // Sep 2025

  return (
    <ScrollView contentContainerStyle={styles.screen}>
        <FitnessCarousel/>
        <Header title="Metrics"/>
      <Text style={styles.pageTitle}>YOUR METRICS</Text>

      <MetricBanner />
      <Pressable onPress ={()=> router.push("/(tabs)/daybyday")}>
      <CalendarWidget state={calendar} onChange={setCalendar} /></Pressable>
      <Text>Click on the Calendar for Daily Milestones</Text>
      <ProgressRing percent={PROGRESS_PERCENT} />
    </ScrollView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const PURPLE = '#7c3aed';
const PURPLE_LIGHT = '#ede9fe';

const styles = StyleSheet.create({
  screen: {
    backgroundColor: '#e5e5e5',
    padding: 20,
    paddingTop: 40,
    flexGrow: 1,
    alignItems: 'center',
  },

  // Page Title
  pageTitle: {
    fontSize: 28,
    fontWeight: '900',
    color: '#1e1b4b',
    letterSpacing: 2,
    marginBottom: 20,
    textAlign: 'center',
  },

  // Metric Banner
  metricBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: PURPLE_LIGHT,
    borderRadius: 12,
    overflow: 'hidden',
    width: '100%',
    marginBottom: 20,
  },
  metricLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 10,
    flex: 1,
  },
  metricIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#ddd6fe',
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricIconText: {
    fontSize: 16,
    fontWeight: '700',
    color: PURPLE,
  },
  metricTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e1b4b',
  },
  metricDate: {
    fontSize: 11,
    color: '#7c3aed',
    marginTop: 2,
  },
  metricScore: {
    backgroundColor: PURPLE,
    paddingHorizontal: 16,
    paddingVertical: 14,
    alignSelf: 'stretch',
    justifyContent: 'center',
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
  },
  metricScoreText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },

  // Calendar Card
  calendarCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    width: '100%',
    marginBottom: 28,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  calendarHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  navBtn: {
    padding: 6,
  },
  navArrow: {
    fontSize: 22,
    color: '#374151',
  },
  calendarSelectors: {
    flexDirection: 'row',
    gap: 8,
  },
  selectorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  selectorText: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '500',
  },
  selectorCaret: {
    fontSize: 10,
    color: '#6b7280',
  },
  dayLabelsRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  dayLabel: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    color: '#9ca3af',
    fontWeight: '600',
  },
  weekRow: {
    flexDirection: 'row',
    marginVertical: 2,
  },
  dayCell: {
    flex: 1,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
  },
  dayCellInRange: {
    backgroundColor: PURPLE_LIGHT,
    borderRadius: 0,
  },
  dayCellRangeStart: {
    backgroundColor: '#1f2937',
    borderRadius: 8,
  },
  dayCellRangeEnd: {
    backgroundColor: '#1f2937',
    borderRadius: 8,
  },
  dayNumber: {
    fontSize: 13,
    color: '#374151',
    fontWeight: '500',
  },
  dayNumberFaded: {
    color: '#d1d5db',
  },
  dayNumberSelected: {
    color: '#ffffff',
    fontWeight: '700',
  },

  // Progress Ring
  progressContainer: {
    alignItems: 'center',
    marginTop: 8,
  },
  progressRingOuter: {
    width: 130,
    height: 130,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  progressRingBg: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 12,
    borderColor: PURPLE_LIGHT,
  },
  progressArc: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 12,
    borderColor: 'transparent',
    borderRightColor: PURPLE,
    borderBottomColor: PURPLE,
  },
  progressCenter: {
    alignItems: 'center',
  },
  progressPercent: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
  },
  progressLabel: {
    fontSize: 12,
    color: '#6b7280',
  },
});