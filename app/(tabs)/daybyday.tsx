import React from 'react';
import {
    FlatList,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

type DayActivity = {
  day: string;
  distance: string | null; // null means REST
};

const activityData: DayActivity[] = [
  { day: 'Monday', distance: '5 kms' },
  { day: 'Tuesday', distance: '8 kms' },
  { day: 'Wednesday', distance: '7 kms' },
  { day: 'Thursday', distance: null },
  { day: 'Friday', distance: '2 kms' },
  { day: 'Saturday', distance: '12 kms' },
];

// Placeholder avatar - replace with your actual image source
const AVATAR = { uri: 'https://i.pravatar.cc/100?img=47' };

const ActivityCard = ({ item }: { item: DayActivity }) => (
  <View style={styles.card}>
    <Text style={styles.dayText}>{item.day}</Text>
    <View style={styles.metricRow}>
      <Image source={AVATAR} style={styles.avatar} />
      <View>
        <Text style={styles.metricLabel}>Distance</Text>
        <Text style={[styles.metricValue, !item.distance && styles.restText]}>
          {item.distance ?? 'REST'}
        </Text>
      </View>
    </View>
  </View>
);

export default function DayByDayActivity() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Day by Day Activity</Text>
      <Text style={styles.subheading}>For last week</Text>

      <FlatList
        data={activityData}
        keyExtractor={(item) => item.day}
        numColumns={2}
        scrollEnabled={false}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => <ActivityCard item={item} />}
        contentContainerStyle={styles.grid}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#ffffff',
    flexGrow: 1,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
  },
  subheading: {
    fontSize: 14,
    color: '#9ca3af',
    marginBottom: 20,
  },
  grid: {
    gap: 12,
  },
  row: {
    gap: 12,
    marginBottom: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 16,
    minHeight: 110,
    justifyContent: 'space-between',
  },
  dayText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 12,
  },
  metricRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 8,
  },
  metricLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
  },
  metricValue: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 1,
  },
  restText: {
    color: '#d1d5db',
  },
});