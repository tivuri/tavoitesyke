import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput } from 'react-native';
import { useState } from 'react';


export default function App() {
  const [age, setAge] = useState<string>("")
  const ageNumberCheck: number = !isNaN(Number(age)) === true ? Number(age) : 0
  const lowerLimit = (220 - Number(ageNumberCheck)) * 0.65
  const upperLimit = (220 - Number(ageNumberCheck)) * 0.85

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Heart Rate Limits Calculator</Text>
      <Text>Enter your age</Text>
      <TextInput
      placeholder='Age'
      keyboardType='numeric'   //'number-pad'
      style={styles.input}
      value={age}
      onChangeText={setAge}
      />
      <Text style={styles.field}>Lower limit: {lowerLimit.toFixed(1)} bpm</Text>

      <Text>Upper limit: {upperLimit.toFixed(1)} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  heading: {
    fontSize: 26,
    margin: 16
  },

  input: {
    height: 40,
    margin: 16,
    paddingHorizontal: 30,
    borderWidth: 1
  },

  field: {
    marginVertical: 8
  }
});
