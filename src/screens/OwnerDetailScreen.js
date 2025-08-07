import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { getAuth, updateProfile, updateEmail } from "firebase/auth";
import { getFirestore, doc, setDoc } from "firebase/firestore";
import { useNavigation } from "@react-navigation/native";




const OwnerDetailScreen = () => {
  const auth = getAuth();
  const firestore = getFirestore();
  const navigation = useNavigation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedType, setSelectedType] = useState("");

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setName(user.displayName || "");
      setEmail(user.email || "");
    }
  }, []);

  const handleSelectType = (type) => {
    setSelectedType(type);
  };

  const handleComplete = async () => {
    const user = auth.currentUser;

    if (!name || !email || !selectedType) {
      Alert.alert("Please fill in all fields.");
      return;
    }

    try {
      // Update Firebase Auth name & email
      if (user) {
        await updateProfile(user, { displayName: name });
        if (email !== user.email) {
          await updateEmail(user, email);
        }

        // Save to Firestore
        const userDocRef = doc(firestore, "owners", user.uid);
        await setDoc(userDocRef, {
          name,
          email,
          businessType: selectedType,
        });

        Alert.alert("Details saved successfully!");
        navigation.navigate("FinalSetup");
      }
    } catch (error) {
      console.error("Error saving details:", error);
      Alert.alert("Something went wrong. Try again.");
    }
  };

  const businessTypes = ["Restaurant", "Retail", "Services", "E-commerce"];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
      />

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.labelBold}>Your Business Type</Text>
      <View style={styles.buttonGroup}>
        {businessTypes.map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.typeButton,
              selectedType === type && styles.selectedTypeButton,
            ]}
            onPress={() => handleSelectType(type)}
          >
            <Text
              style={[
                styles.typeButtonText,
                selectedType === type && styles.selectedTypeButtonText,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.completeButton} onPress={handleComplete}>
        <Text style={styles.completeButtonText}>Complete</Text>
      </TouchableOpacity>
    </View>
  );
};

export default OwnerDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  label: {
    fontSize: 16,
    marginTop: 15,
    color: "#555",
  },
  labelBold: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 25,
    marginBottom: 10,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginTop: 5,
  },
  buttonGroup: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  typeButton: {
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: "#eee",
    borderRadius: 8,
    margin: 5,
  },
  selectedTypeButton: {
    backgroundColor: "#007bff",
  },
  typeButtonText: {
    color: "#333",
  },
  selectedTypeButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  completeButton: {
    backgroundColor: "#28a745",
    padding: 15,
    borderRadius: 8,
    marginTop: 30,
    alignItems: "center",
  },
  completeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
