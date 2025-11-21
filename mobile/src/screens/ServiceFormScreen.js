import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { createService, updateService } from '../api/services';

export default function ServiceFormScreen() {
  const navigation = useNavigation();
  const { params } = useRoute();
  const editingService = params?.service;

  const [form, setForm] = useState({
    name: editingService?.name || '',
    price: editingService?.price ? String(editingService.price) : '',
    is_active: editingService?.is_active ?? true
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    if (!form.name || !form.price) {
      Alert.alert('Validation', 'Please provide name and price');
      return;
    }

    const payload = {
      name: form.name,
      price: Number(form.price),
      is_active: form.is_active
    };

    try {
      setSaving(true);
      if (editingService) {
        await updateService(editingService.id, payload);
      } else {
        await createService(payload);
      }
      Alert.alert('Success', `Service ${editingService ? 'updated' : 'created'} successfully`, [
        {
          text: 'OK',
          onPress: () => navigation.goBack()
        }
      ]);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.field}>
        <Text style={styles.label}>Service Name</Text>
        <TextInput
          style={styles.input}
          value={form.name}
          onChangeText={(text) => handleChange('name', text)}
          placeholder="e.g. Teeth Cleaning"
        />
      </View>

      <View style={styles.field}>
        <Text style={styles.label}>Price (USD)</Text>
        <TextInput
          style={styles.input}
          value={form.price}
          keyboardType="decimal-pad"
          onChangeText={(text) => handleChange('price', text)}
          placeholder="50.00"
        />
      </View>

      <View style={[styles.field, styles.toggleRow]}>
        <Text style={styles.label}>Active</Text>
        <Switch
          value={form.is_active}
          onValueChange={(value) => handleChange('is_active', value)}
        />
      </View>

      <Pressable
        style={[styles.button, saving && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={saving}
      >
        <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Save Service'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16
  },
  field: {
    marginBottom: 16
  },
  label: {
    fontWeight: '600',
    marginBottom: 6,
    color: '#111827'
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonDisabled: {
    opacity: 0.6
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16
  }
});
