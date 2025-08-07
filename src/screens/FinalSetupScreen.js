// src/screens/FinalSetupScreen.js
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialIcons } from "@expo/vector-icons";

export default function FinalSetupScreen({ navigation }) {
  const handleLogout = () => {
    alert("Logged out successfully!");
    navigation.navigate("Login");
  };

  return (
    <View style={styles.container}>
      {/* Gradient Header */}
      <LinearGradient
        colors={["#b31217", "#e52d27"]}
        style={styles.header}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Text style={styles.headerTitle}>Complete account setup</Text>
        <Text style={styles.headerSubtitle}>
          to place orders and get the full experience
        </Text>
        <View style={styles.onboardingRow}>
          <MaterialIcons name="check-circle" size={18} color="#fff" />
          <Text style={styles.onboardingText}>
            Place orders after onboarding
          </Text>
        </View>
      </LinearGradient>

      {/* Sections */}
      <View style={styles.card}>
        {/* Owner details */}
        {/* <View style={styles.row}>
          <View style={styles.left}>
            <MaterialIcons name="person" size={22} color="#0d47a1" />
            <Text style={styles.text}>Owner details</Text>
            <MaterialIcons name="check-circle" size={18} color="green" />
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>
        </View> */}


        // Owner details row
<View style={styles.row}>
  <View style={styles.left}>
    <MaterialIcons name="person" size={22} color="#0d47a1" />
    <Text style={styles.text}>Owner details</Text>
    <MaterialIcons name="check-circle" size={18} color="green" />
  </View>
  <TouchableOpacity
    style={styles.editBtn}
    onPress={() => navigation.navigate("OwnerDetail")}
  >
    <Text style={styles.editBtnText}>Edit</Text>
  </TouchableOpacity>
</View>

        {/* Business details
        <View style={styles.row}>
          <View style={styles.left}>
            <MaterialIcons name="business" size={22} color="#0d47a1" />
            <Text style={styles.text}>Business details</Text>
          </View>
          <TouchableOpacity style={styles.addBtn}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity>
        </View> */}
        // Business details row
<View style={styles.row}>
  <View style={styles.left}>
    <MaterialIcons name="business" size={22} color="#0d47a1" />
    <Text style={styles.text}>Business details</Text>
  </View>
  <TouchableOpacity
    style={styles.addBtn}
    onPress={() => navigation.navigate("BusinessDetail")}
  >
    <Text style={styles.addBtnText}>Add</Text>
  </TouchableOpacity>
</View>

        {/* Store details */}
        <View style={styles.row}>
          <View style={styles.left}>
            <MaterialIcons name="store" size={22} color="#0d47a1" />
            <Text style={styles.text}>Store details</Text>
          </View>
           {/* <TouchableOpacity style={styles.addBtn}>
            <Text style={styles.addBtnText}>Add</Text>
          </TouchableOpacity> */}
      

      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('StoreDetail')}>
  <Text style={styles.addBtnText}>Add</Text>
</TouchableOpacity>

  </View>
      </View> 

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },

  header: {
    padding: 20,
    paddingTop: 150,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerTitle: { fontSize: 40, fontWeight: "bold", color: "#fff" },
  headerSubtitle: { fontSize: 20, color: "#fff", marginTop: 5 },
  onboardingRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  onboardingText: { color: "#fff", marginLeft: 6, fontSize: 13 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginHorizontal: 15,
    marginTop: 20,
    paddingVertical: 8,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 14,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  left: { flexDirection: "row", alignItems: "center", gap: 8 },
  text: { fontSize: 15.5, color: "#333", fontWeight: "500" },

  editBtn: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 14,
    elevation: 2,
  },
  editBtnText: { fontSize: 13.5, color: "#333", fontWeight: "500" },

  addBtn: {
    backgroundColor: "#d32f2f",
    borderRadius: 20,
    paddingVertical: 6,
    paddingHorizontal: 16,
    elevation: 2,
  },
  addBtnText: { fontSize: 13.5, color: "#fff", fontWeight: "bold" },

  logoutBtn: {
    backgroundColor: "#e76f51",
    padding: 14,
    borderRadius: 8,
    marginHorizontal: 20,
    marginTop: 25,
    alignItems: "center",
    elevation: 2,
  },
  logoutText: { color: "#fff", fontWeight: "bold", fontSize: 15 },
});




