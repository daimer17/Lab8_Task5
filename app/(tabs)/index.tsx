import React, { useEffect, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";

export default function HomeScreen() {
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("");

  useEffect(() => {
    loadName();
  }, []);

  const loadName = async () => {
    try {
      const value = await AsyncStorage.getItem("username");

      if (value !== null) {
        setSavedName(value);
        setName(value);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const saveName = async () => {
    try {
      await AsyncStorage.setItem("username", name);
      setSavedName(name);
      alert("Ім'я збережено");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        AsyncStorage
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Введіть ім'я"
        value={name}
        onChangeText={setName}
      />

      <Pressable
        style={styles.button}
        onPress={saveName}
      >
        <Text style={styles.buttonText}>
          Зберегти
        </Text>
      </Pressable>

      <Text style={styles.saved}>
        Збережене ім'я:
      </Text>

      <Text style={styles.name}>
        {savedName}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    fontSize: 18,
  },

  button: {
    backgroundColor: "#1976D2",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },

  saved: {
    marginTop: 40,
    fontSize: 18,
    textAlign: "center",
  },

  name: {
    marginTop: 10,
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "green",
  },

});