import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";

export default function InputField({ label, ...props }) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput style={styles.input} placeholderTextColor="#aaa" {...props} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: "100%", marginBottom: 15 },
  label: { color: "#fff", marginBottom: 5, fontFamily: "Sora-Regular" },
  input: {
    backgroundColor: "#fff",
    borderRadius: 5,
    padding: 12,
    fontFamily: "Sora-Regular",
  },
});
