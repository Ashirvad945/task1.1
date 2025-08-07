import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { db } from "../services/firebaseConfig";
import { setDoc, doc } from "firebase/firestore";
import Icon from "react-native-vector-icons/MaterialIcons";

export default function SignUpScreen({ route, navigation }) {
  const { phone } = route.params;

  const [legalName, setLegalName] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState("");
  const [pincode, setPincode] = useState("");

  const saveUser = async () => {
    if (!legalName || !name || !address || !email || !pincode) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      await setDoc(doc(db, "users", phone), {
        legalName,
        name,
        address,
        email,
        pincode,
        phone,
      });
      Alert.alert("Success", "User profile saved successfully!");
      navigation.replace("FinalSetup");
    } catch (error) {
      Alert.alert("Error", "Error saving user: " + error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Sign Up</Text>

      {/* Legal Name */}
      <View style={styles.inputContainer}>
        <Icon name="business" size={20} color="#FF6F61" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Legal Entity Name"
          value={legalName}
          onChangeText={setLegalName}
        />
      </View>

      {/* Name */}
      <View style={styles.inputContainer}>
        <Icon name="person" size={20} color="#FF6F61" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
      </View>

      {/* Address */}
      <View style={styles.inputContainer}>
        <Icon name="location-on" size={20} color="#FF6F61" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Your Address"
          value={address}
          onChangeText={setAddress}
        />
      </View>

      {/* Email */}
      <View style={styles.inputContainer}>
        <Icon name="email" size={20} color="#FF6F61" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Your Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
      </View>

      {/* Pincode */}
      <View style={styles.inputContainer}>
        <Icon name="pin-drop" size={20} color="#FF6F61" style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Your Pincode"
          value={pincode}
          onChangeText={setPincode}
          keyboardType="number-pad"
        />
      </View>

      {/* Submit Button */}
      <TouchableOpacity style={styles.button} onPress={saveUser}>
        <View style={styles.buttonContent}>
          <Text style={styles.buttonText}>Done</Text>
          <Icon name="arrow-forward" size={20} color="#fff" style={styles.buttonIcon} />
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#000",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "85%",
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 10,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
    color: "#333",
  },
  button: {
    backgroundColor: "#A9A9A9",
    paddingVertical: 15,
    borderRadius: 25,
    width: "85%",
    alignItems: "center",
    marginTop: 20,
  },
  buttonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    marginRight: 8,
  },
  buttonIcon: {
    marginTop: 2,
  },
});


