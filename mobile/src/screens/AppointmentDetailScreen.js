import { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import {
  fetchAppointmentById,
  updateAppointment,
  cancelAppointment
} from '../api/appointments';
import { fetchServices } from '../api/services';
import OptionPicker from '../components/OptionPicker';

const STATUS_OPTIONS = [
  { label: 'Scheduled', value: 'scheduled' },
  { label: 'Completed', value: 'completed' },
  { label: 'Cancelled', value: 'cancelled' },
  { label: 'No Show', value: 'no_show' },
  { label: 'Rescheduled', value: 'rescheduled' }
];

export default function AppointmentDetailScreen() {
  const { params } = useRoute();
  const navigation = useNavigation();
  const appointmentId = params?.appointmentId;

  const [appointment, setAppointment] = useState(null);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    date: '',
    time: '',
    service_id: '',
    status: 'scheduled'
  });

  const loadAppointment = async () => {
    try {
      setLoading(true);
      const [appointmentData, servicesData] = await Promise.all([
        fetchAppointmentById(appointmentId),
        fetchServices()
      ]);
      setAppointment(appointmentData);
      setServices(
        servicesData
          .filter((svc) => svc.is_active)
          .map((svc) => ({ label: `${svc.name} ($${Number(svc.price).toFixed(2)})`, value: svc.id }))
      );
      setForm({
        date: appointmentData.date,
        time: appointmentData.time,
        service_id: appointmentData.service_id,
        status: appointmentData.status
      });
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (appointmentId) {
      loadAppointment();
    }
  }, [appointmentId]);

  const handleSave = async () => {
    try {
      setSaving(true);
      await updateAppointment(appointmentId, form);
      Alert.alert('Success', 'Appointment updated');
      loadAppointment();
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = async () => {
    Alert.alert('Cancel Appointment', 'Are you sure you want to cancel this appointment?', [
      { text: 'No' },
      {
        text: 'Yes',
        style: 'destructive',
        onPress: async () => {
          try {
            setSaving(true);
            await cancelAppointment(appointmentId);
            Alert.alert('Cancelled', 'Appointment cancelled successfully');
            loadAppointment();
          } catch (err) {
            Alert.alert('Error', err.message);
          } finally {
            setSaving(false);
          }
        }
      }
    ]);
  };

  const serviceOptions = useMemo(() => services, [services]);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!appointment) {
    return (
      <View style={styles.centered}>
        <Text>Appointment not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Patient</Text>
        <Pressable
          onPress={() => navigation.navigate('PatientProfile', { patientId: appointment.patient_id })}
        >
          <Text style={styles.primaryText}>{appointment.patients?.name}</Text>
          <Text style={styles.subText}>Tap to view profile</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Dentist</Text>
        <Pressable
          onPress={() => navigation.navigate('DentistProfile', { dentistId: appointment.dentist_id })}
        >
          <Text style={styles.primaryText}>{appointment.dentists?.name}</Text>
          <Text style={styles.subText}>{appointment.dentists?.specialization || 'General'}</Text>
          <Text style={styles.subText}>Tap to view profile</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Appointment Details</Text>
        <TextInput
          style={styles.input}
          value={form.date}
          onChangeText={(text) => setForm((prev) => ({ ...prev, date: text }))
          }
          placeholder="YYYY-MM-DD"
        />
        <TextInput
          style={styles.input}
          value={form.time}
          onChangeText={(text) => setForm((prev) => ({ ...prev, time: text }))
          }
          placeholder="HH:mm"
        />
        <OptionPicker
          label="Service"
          value={form.service_id}
          options={serviceOptions}
          onChange={(value) => setForm((prev) => ({ ...prev, service_id: value }))}
        />
        <OptionPicker
          label="Status"
          value={form.status}
          options={STATUS_OPTIONS}
          onChange={(value) => setForm((prev) => ({ ...prev, status: value }))}
        />
      </View>

      <Pressable style={[styles.button, styles.primaryButton]} onPress={handleSave} disabled={saving}>
        <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Save Changes'}</Text>
      </Pressable>
      <Pressable style={[styles.button, styles.secondaryButton]} onPress={handleCancel} disabled={saving}>
        <Text style={[styles.buttonText, styles.secondaryButtonText]}>Cancel Appointment</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f9fafb'
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  section: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 8,
    fontSize: 16,
    color: '#111827'
  },
  primaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937'
  },
  subText: {
    color: '#6b7280'
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginBottom: 12
  },
  button: {
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12
  },
  primaryButton: {
    backgroundColor: '#2563eb'
  },
  secondaryButton: {
    backgroundColor: '#fee2e2',
    borderWidth: 1,
    borderColor: '#fecaca'
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600'
  },
  secondaryButtonText: {
    color: '#b91c1c'
  }
});
