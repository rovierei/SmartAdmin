import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function AppointmentCard({ appointment, onPress }) {
  const { patients, dentists, services } = appointment;

  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.rowBetween}>
        <Text style={styles.patient}>{patients?.name || 'Unknown Patient'}</Text>
        <Text style={[styles.status, styles[`status_${appointment.status}`]]}>
          {appointment.status}
        </Text>
      </View>
      <Text style={styles.meta}>Dentist: {dentists?.name}</Text>
      <Text style={styles.meta}>Service: {services?.name}</Text>
      <Text style={styles.meta}>{appointment.date} @ {appointment.time}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8
  },
  patient: {
    fontSize: 16,
    fontWeight: '600'
  },
  meta: {
    color: '#555',
    marginBottom: 2
  },
  status: {
    textTransform: 'capitalize',
    fontWeight: '600'
  },
  status_scheduled: {
    color: '#1d4ed8'
  },
  status_completed: {
    color: '#16a34a'
  },
  status_cancelled: {
    color: '#b91c1c'
  },
  status_no_show: {
    color: '#eab308'
  },
  status_rescheduled: {
    color: '#0f766e'
  }
});
