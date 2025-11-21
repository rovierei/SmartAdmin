import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import AppointmentCard from '../components/AppointmentCard';
import { fetchAppointments } from '../api/appointments';

const STATUS_FILTERS = ['all', 'scheduled', 'completed', 'cancelled'];

export default function AppointmentsScreen() {
  const navigation = useNavigation();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');

  const loadAppointments = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      setError(null);
      const params = statusFilter === 'all' ? {} : { status: statusFilter };
      const data = await fetchAppointments(params);
      setAppointments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadAppointments();
    }, [statusFilter])
  );

  useEffect(() => {
    loadAppointments();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadAppointments(false);
  };

  const renderItem = ({ item }) => (
    <AppointmentCard
      appointment={item}
      onPress={() => navigation.navigate('AppointmentDetail', { appointmentId: item.id })}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.filterRow}>
        {STATUS_FILTERS.map((status) => (
          <Text
            key={status}
            style={[styles.filterChip, statusFilter === status && styles.filterChipActive]}
            onPress={() => setStatusFilter(status)}
          >
            {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
          </Text>
        ))}
      </View>

      {loading && !refreshing ? (
        <ActivityIndicator size="large" style={styles.loader} />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          data={appointments}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          contentContainerStyle={appointments.length === 0 && styles.emptyList}
          ListEmptyComponent={<Text>No appointments found.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f3f4f6'
  },
  loader: {
    marginTop: 32
  },
  error: {
    color: '#b91c1c',
    textAlign: 'center',
    marginTop: 16
  },
  emptyList: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  filterRow: {
    flexDirection: 'row',
    marginBottom: 12,
    flexWrap: 'wrap',
    gap: 8
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#e5e7eb',
    borderRadius: 16,
    color: '#374151'
  },
  filterChipActive: {
    backgroundColor: '#1d4ed8',
    color: '#fff'
  }
});
