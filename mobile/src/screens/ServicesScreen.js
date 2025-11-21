import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { fetchServices, toggleService } from '../api/services';

export default function ServicesScreen() {
  const navigation = useNavigation();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  const loadServices = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      setError(null);
      const data = await fetchServices();
      setServices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadServices();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadServices(false);
  };

  const handleToggle = async (service) => {
    try {
      await toggleService(service.id, !service.is_active);
      loadServices(false);
    } catch (err) {
      Alert.alert('Error', err.message);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.rowBetween}>
        <View>
          <Text style={styles.serviceName}>{item.name}</Text>
          <Text style={styles.price}>${Number(item.price).toFixed(2)}</Text>
        </View>
        <Text style={[styles.status, item.is_active ? styles.active : styles.inactive]}>
          {item.is_active ? 'Active' : 'Disabled'}
        </Text>
      </View>
      <View style={styles.actionsRow}>
        <Pressable
          style={[styles.actionButton, styles.editButton]}
          onPress={() => navigation.navigate('ServiceForm', { service: item })}
        >
          <Ionicons name="create-outline" size={18} color="#1d4ed8" />
          <Text style={styles.actionText}>Edit</Text>
        </Pressable>
        <Pressable
          style={[styles.actionButton, styles.toggleButton]}
          onPress={() => handleToggle(item)}
        >
          <Ionicons
            name={item.is_active ? 'close-circle-outline' : 'checkmark-circle-outline'}
            size={18}
            color={item.is_active ? '#b91c1c' : '#059669'}
          />
          <Text style={styles.actionText}>{item.is_active ? 'Disable' : 'Enable'}</Text>
        </Pressable>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {loading && !refreshing ? (
        <ActivityIndicator size="large" style={styles.loader} />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : (
        <FlatList
          data={services}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          contentContainerStyle={services.length === 0 && styles.emptyList}
          ListEmptyComponent={<Text>No services yet</Text>}
        />
      )}

      <Pressable style={styles.fab} onPress={() => navigation.navigate('ServiceForm')}>
        <Ionicons name="add" color="#fff" size={24} />
      </Pressable>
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
    justifyContent: 'space-between'
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600'
  },
  price: {
    color: '#6b7280'
  },
  status: {
    fontWeight: '600'
  },
  active: {
    color: '#059669'
  },
  inactive: {
    color: '#b91c1c'
  },
  actionsRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 12
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1
  },
  editButton: {
    borderColor: '#bfdbfe',
    backgroundColor: '#dbeafe'
  },
  toggleButton: {
    borderColor: '#fee2e2',
    backgroundColor: '#ffe4e6'
  },
  actionText: {
    marginLeft: 6,
    fontWeight: '600',
    color: '#111827'
  },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 32,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4
  }
});
