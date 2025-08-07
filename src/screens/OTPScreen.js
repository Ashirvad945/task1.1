import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  SafeAreaView,
} from "react-native";
import Checkbox from "expo-checkbox";

export default function OTPScreen({ route, navigation }) {
  const { confirmation, phone } = route.params;
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [resendTimer, setResendTimer] = useState(24);

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [whatsappUpdates, setWhatsappUpdates] = useState(false);

  const otpInputs = useRef([]);

  useEffect(() => {
    let timer = resendTimer > 0 && setInterval(() => setResendTimer((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [resendTimer]);

  const handleOtpChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      otpInputs.current[index + 1]?.focus();
    }
  };

  const verifyOTP = async () => {
    const otpCode = otp.join("");
    if (otpCode.length !== 6) {
      Alert.alert("Invalid OTP", "Please enter a valid 6-digit OTP.");
      return;
    }
    if (!agreeTerms) {
      Alert.alert("Required", "Please agree to the terms & conditions.");
      return;
    }

    try {
      await confirmation.confirm(otpCode);
      Alert.alert("Success", "Phone number verified successfully!");
      navigation.replace("SignUp", { phone });
    } catch (error) {
      console.log("OTP Verification Error:", error);
      Alert.alert("Verification Failed", "Incorrect OTP or expired.");
    }
  };

  const resendCode = () => {
    setResendTimer(24);
    // 🔥 Resend logic yaha add kar sakte ho
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Verification</Text>
      <Text style={styles.subtitle}>
        We've sent you the verification code on {phone}{" "}
        <Text style={styles.edit}>edit</Text>
      </Text>

      {/* 🔢 OTP Inputs */}
      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            style={styles.otpInput}
            keyboardType="number-pad"
            maxLength={1}
            value={digit}
            onChangeText={(text) => handleOtpChange(text, index)}
            ref={(ref) => (otpInputs.current[index] = ref)}
          />
        ))}
      </View>

      {/* 🔄 Resend */}
      <Text style={styles.resend}>
        Resend code in {resendTimer}s
        {resendTimer === 0 && (
          <TouchableOpacity onPress={resendCode}>
            <Text style={styles.resendLink}> Resend</Text>
          </TouchableOpacity>
        )}
      </Text>

      {/* ✅ Combined Checkboxes Section */}
      <View style={styles.checkboxContainer}>
        <View style={styles.checkboxRow}>
          <Checkbox value={agreeTerms} onValueChange={setAgreeTerms} color={agreeTerms ? "#2a9d8f" : undefined} />
          <Text style={styles.checkboxText}>
            I agree to Chefs Marche privacy policy and terms & conditions.
          </Text>
        </View>

        <View style={styles.checkboxRow}>
          <Checkbox value={whatsappUpdates} onValueChange={setWhatsappUpdates} color={whatsappUpdates ? "#25D366" : undefined} />
          <Text style={styles.checkboxText}>
            Send updates on WhatsApp
          </Text>
        </View>
      </View>

      {/* 🔘 Verify Button */}
      <TouchableOpacity style={styles.button} onPress={verifyOTP}>
        <Text style={styles.buttonText}>Verify OTP</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  subtitle: { fontSize: 16, color: "#666", marginBottom: 20, textAlign: "center" },
  edit: { color: "#1E90FF", textDecorationLine: "underline" },
  otpContainer: { flexDirection: "row", justifyContent: "center", marginBottom: 20 },
  otpInput: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    textAlign: "center",
    marginHorizontal: 5,
  },
  resend: { fontSize: 14, color: "#FF4500", textAlign: "center", marginBottom: 20 },
  resendLink: { color: "#1E90FF", textDecorationLine: "underline" },
  checkboxContainer: { marginBottom: 20, paddingHorizontal: 10 },
  checkboxRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  checkboxText: { marginLeft: 8, fontSize: 14, color: "#333", flex: 1 },
  button: { backgroundColor: "#2a9d8f", padding: 15, borderRadius: 8, alignItems: "center" },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});





