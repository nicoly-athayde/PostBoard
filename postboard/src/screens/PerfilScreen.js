import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export default function PerfilScreen() {
  return (
    <View style={styles.container}>
      
      <Image
        source={{ uri: 'https://i.pravatar.cc/150' }}
        style={styles.avatar}
      />

      <Text style={styles.nome}>Seu Nome</Text>
      <Text style={styles.email}>seuemail@email.com</Text>

      <View style={styles.infoBox}>
        <Text style={styles.info}>Posts criados: 10</Text>
        <Text style={styles.info}>Membro desde: 2026</Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  email: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 20,
  },
  infoBox: {
    width: '100%',
    marginTop: 20,
  },
  info: {
    fontSize: 16,
    marginBottom: 10,
  },
});