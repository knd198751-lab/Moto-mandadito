import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyD4y97ukiw0_lXY297dWqQGaaCzoHtWQEE",
  authDomain: "mandaditos-9b8ac.firebaseapp.com",
  projectId: "mandaditos-9b8ac",
  storageBucket: "mandaditos-9b8ac.appspot.com",
  messagingSenderId: "651672478775",
  appId: "1:651672478775:web:ef1915e78947fb2adb4bb2",
  measurementId: "G-6GVZZGYN0P"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default function App() {
  const [user, setUser] = useState(null);

  const handleLogin = async () => {
    try {
      const result = await signInAnonymously(auth);
      setUser(result.user);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Moto Mandaditos</Text>
      {user ? (
        <Text>Bienvenido: {user.uid}</Text>
      ) : (
        <Button title="Entrar" onPress={handleLogin} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
