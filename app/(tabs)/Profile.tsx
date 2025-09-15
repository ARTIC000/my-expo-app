import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Switch,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const [receiveNotifications, setReceiveNotifications] = useState(true);
  const [shareLocation, setShareLocation] = useState(false);

  return (
    <View style={styles.container}>
      <ScrollView>
        {/* Header más alto */}
        <View style={styles.headerWrapper}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Profile</Text>
            <TouchableOpacity>
              <Ionicons name="settings-outline" size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Info de perfil sobrepuesta */}
        <View style={styles.profileInfo}>
          <Image
            source={require('@/assets/images/si.jpeg')} // Reemplaza con tu imagen de avatar
            style={styles.avatar}
          />
          <View>
            <Text style={styles.profileName}>Laura Viet</Text>
            <Text style={styles.profilePoints}>⭐ 134 points</Text>
          </View>
        </View>

        {/* Sección de cuenta */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          {[
            "Account details",
            "Payment details",
            "Order history",
            "Rewards",
            "Student discount",
          ].map((item, index) => (
            <TouchableOpacity style={styles.item} key={index}>
              <Text style={styles.itemText}>{item}</Text>
              <Ionicons name="chevron-forward-outline" size={18} color="#999" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Notificaciones */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Notifications</Text>
          <View style={styles.toggleItem}>
            <Text style={styles.toggleText}>Receive notifications</Text>
            <Switch
              value={receiveNotifications}
              onValueChange={setReceiveNotifications}
            />
          </View>
          <View style={styles.toggleItem}>
            <Text style={styles.toggleText}>Share location data</Text>
            <Switch
              value={shareLocation}
              onValueChange={setShareLocation}
            />
          </View>
        </View>

        {/* Otros */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Other</Text>
          <TouchableOpacity style={styles.item}>
            <Ionicons name="location-outline" size={18} color="#999" />
            <Text style={styles.itemText}>Location</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.item}>
            <Ionicons name="document-text-outline" size={18} color="#999" />
            <Text style={styles.itemText}>Companies</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fefefe',
  },
  headerWrapper: {
    backgroundColor: '#2C3E50',
    height: 180,
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2e9e9ff',
    padding: 20,
    marginTop: -40,
    marginHorizontal: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 3,
    gap: 12,
    borderBottomStartRadius: 40,
    borderBottomEndRadius: 40,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    borderColor: '#fff',
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  profilePoints: {
    fontSize: 14,
    color: '#999',
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#555',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderColor: '#eee',
    gap: 10,
  },
  itemText: {
    fontSize: 15,
    color: '#333',
  },
  toggleItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderColor: '#eee',
  },
  toggleText: {
    fontSize: 15,
    color: '#333',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 0.5,
    borderColor: '#ddd',
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
});
