import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Image,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../services/firebaseConfig";
import { Feather } from "@expo/vector-icons";

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState("");
  const recaptchaVerifier = useRef(null);

  const sendOTP = async () => {
    if (!phone || phone.length !== 10) {
      Alert.alert("Invalid Number", "Please enter a valid 10-digit phone number.");
      return;
    }

    try {
      const phoneNumber = `+91${phone.trim()}`;
      console.log("Sending OTP to:", phoneNumber);

      const confirmation = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        recaptchaVerifier.current
      );

      navigation.navigate("OTP", { confirmation, phone });
    } catch (error) {
      console.log("OTP Error:", error);
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={auth.app.options}
        attemptInvisibleVerification={true}
      />

      <View style={styles.content}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>secret ingredients!!!</Text>
        <Text style={styles.subtitle}>supplied daily</Text>

        <View style={styles.inputContainer}>
          <Feather name="phone" size={20} color="#888" style={styles.icon} />
          <TextInput
            style={styles.input}
            placeholder="Your Contact No."
            placeholderTextColor="#888"
            keyboardType="phone-pad"
            maxLength={10}
            value={phone}
            onChangeText={setPhone}
          />
        </View>
      </View>

      {/* ✅ Enhanced Send OTP Button */}
      <TouchableOpacity activeOpacity={0.85} style={styles.button} onPress={sendOTP}>
        <Text style={styles.buttonText}>Send OTP</Text>
        <Feather name="arrow-right" size={24} color="#fff" style={styles.buttonIcon} />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },
  logo: {
    width: 200,
    height: 120,
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "#555",
    textAlign: "center",
    marginBottom: 50,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 15,
    marginBottom: 20,
    width: "100%",
    backgroundColor: "#f8f8f8",
  },
  icon: { marginRight: 10 },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: "#333",
  },
  button: {
    backgroundColor: "#e63946", // 🔥 Vibrant red
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 30,
    marginHorizontal: 30,
    marginBottom: 60,
    elevation: 3, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 18,
    marginRight: 8,
  },
  buttonIcon: {
    marginTop: 2,
  },
});


























