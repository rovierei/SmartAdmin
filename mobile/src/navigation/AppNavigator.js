import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import AppointmentsScreen from '../screens/AppointmentsScreen';
import AppointmentDetailScreen from '../screens/AppointmentDetailScreen';
import PatientProfileScreen from '../screens/PatientProfileScreen';
import DentistProfileScreen from '../screens/DentistProfileScreen';
import ServicesScreen from '../screens/ServicesScreen';
import ServiceFormScreen from '../screens/ServiceFormScreen';

const AppointmentsStack = createNativeStackNavigator();
const ServicesStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AppointmentsStackNavigator() {
  return (
    <AppointmentsStack.Navigator>
      <AppointmentsStack.Screen
        name="AppointmentsList"
        component={AppointmentsScreen}
        options={{ title: 'Appointments' }}
      />
      <AppointmentsStack.Screen
        name="AppointmentDetail"
        component={AppointmentDetailScreen}
        options={{ title: 'Appointment Details' }}
      />
      <AppointmentsStack.Screen
        name="PatientProfile"
        component={PatientProfileScreen}
        options={{ title: 'Patient Profile' }}
      />
      <AppointmentsStack.Screen
        name="DentistProfile"
        component={DentistProfileScreen}
        options={{ title: 'Dentist Profile' }}
      />
    </AppointmentsStack.Navigator>
  );
}

function ServicesStackNavigator() {
  return (
    <ServicesStack.Navigator>
      <ServicesStack.Screen
        name="ServicesList"
        component={ServicesScreen}
        options={{ title: 'Services' }}
      />
      <ServicesStack.Screen
        name="ServiceForm"
        component={ServiceFormScreen}
        options={({ route }) => ({
          title: route.params?.service ? 'Edit Service' : 'New Service'
        })}
      />
    </ServicesStack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            const iconMap = {
              Appointments: 'calendar-outline',
              Services: 'medical-outline'
            };
            return <Ionicons name={iconMap[route.name]} color={color} size={size} />;
          }
        })}
      >
        <Tab.Screen name="Appointments" component={AppointmentsStackNavigator} />
        <Tab.Screen name="Services" component={ServicesStackNavigator} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
