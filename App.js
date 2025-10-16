import React from 'react';
import { Image, StyleSheet, View, Text } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Carte étudiante */}
      <View style={styles.card}>
        {/* En-tête */}
        <View style={styles.header}>
          <Image
            source={require('./assets/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <View>
            <Text style={styles.appTitle}>Student Card App</Text>
            <Text style={styles.schoolName}>EMSI CENTRE</Text>
          </View>
        </View>

        {/* Ligne de séparation */}
        <View style={styles.separator} />

        {/* Informations de l'étudiant */}
        <View style={styles.info}>
          <Text style={styles.label}>
            Nom : <Text style={styles.value}>RAMI</Text>
          </Text>
          <Text style={styles.label}>
            Prénom : <Text style={styles.value}>Hiba</Text>
          </Text>
          <Text style={styles.label}>
            Année universitaire : <Text style={styles.value}>2025 / 2026</Text>
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e5e7eb',
  },
  card: {
    backgroundColor: '#ffffff',
    width: '85%',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 80,
    height: 80,
  },
  appTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#008000', // bleu
  },
  schoolName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#008000', // gris foncé
  },
  separator: {
    height: 1,
    backgroundColor: '#cbd5e1',
    marginVertical: 15,
  },
  info: {
    gap: 8,
  },
  label: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  value: {
    fontSize: 17,
    color: '#1d4ed8',
    fontWeight: 'bold',
  },
});