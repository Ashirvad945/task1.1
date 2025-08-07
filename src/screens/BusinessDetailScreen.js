




import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Alert, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { auth, db } from '../services/firebaseConfig'; // update path if needed
import { doc, setDoc } from 'firebase/firestore';

export default function BusinessDetailScreen() {
  const [pan, setPan] = useState('');
  const [entityNumber, setEntityNumber] = useState('');
  const [dob, setDob] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [gst, setGst] = useState('');

  // ✅ Validators
  const validatePan = (pan) => /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan.toUpperCase());
  const validateGst = (gst) =>
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/.test(gst.toUpperCase());

  const handleSave = async () => {
    if (!validatePan(pan)) {
      Alert.alert('Invalid PAN', 'Please enter a valid PAN number in format ABCDE1234F.');
      return;
    }
    if (!validateGst(gst)) {
      Alert.alert('Invalid GST', 'Please enter a valid GST number.');
      return;
    }

    const user = auth.currentUser;
    if (!user) {
      Alert.alert('Not logged in', 'Please log in to save your business details.');
      return;
    }

    try {
      await setDoc(doc(db, 'businessDetails', user.uid), {
        pan: pan.toUpperCase(),
        entityNumber,
        dob: dob.toISOString(),
        gst: gst.toUpperCase(),
        updatedAt: new Date().toISOString(),
      });

      Alert.alert('Success', 'Business details saved to Firebase!');
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to save. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Enter PAN of Legal Entity</Text>
      <Text style={styles.subText}>
        This will be your primary PAN number and will be used for all your outlets.
      </Text>

      {/* ✅ PAN Input with formatting */}
      <TextInput
        style={styles.input}
        placeholder="PAN Number"
        value={pan}
        maxLength={10}
        onChangeText={(text) => {
          const formatted = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
          setPan(formatted);
        }}
        autoCapitalize="characters"
      />
      {pan && !validatePan(pan) && (
        <Text style={{ color: 'red', marginBottom: 10 }}>PAN format should be ABCDE1234F</Text>
      )}

      <TextInput
        style={styles.input}
        placeholder="Entity Number"
        value={entityNumber}
        onChangeText={setEntityNumber}
      />

      <TouchableOpacity style={styles.input} onPress={() => setShowDatePicker(true)}>
        <Text>{dob.toDateString()}</Text>
      </TouchableOpacity>
      {showDatePicker && (
        <DateTimePicker
          value={dob}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDob(selectedDate);
          }}
        />
      )}

      <TextInput
        style={styles.input}
        placeholder="GST Number"
        value={gst}
        onChangeText={(text) => {
          const formatted = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
          setGst(formatted);
        }}
        autoCapitalize="characters"
      />
      {gst && !validateGst(gst) && (
        <Text style={{ color: 'red', marginBottom: 10 }}>Invalid GST format</Text>
      )}

      <View style={styles.button}>
        <Button title="Save" onPress={handleSave} />
      </View>
    </View>
  );
}

// ✅ Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    marginTop: 50,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    padding: 12,
    marginBottom: 15,
    borderRadius: 6,
  },
  button: {
    marginTop: 20,
  },
});

