import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Logo from "../components/Logo";
import InputField from "../components/InputField";
import Button from "../components/Button";
import Footer from "../components/Footer";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Logo />

      {/* Inputs */}
      <InputField
        label="Email Address"
        value={email}
        onChangeText={setEmail}
        placeholder="Enter email"
      />
      <InputField
        label="Password"
        value={password}
        onChangeText={setPassword}
        placeholder="Enter password"
        secureTextEntry
      />

      {/* Forgot Password */}
      <TouchableOpacity>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <Button title="LOG IN" onPress={() => console.log("Login pressed")} />
    
      
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1A1851",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  forgotText: {
    alignSelf: "flex-end",
    marginVertical: 10,
    color: "#FCB315",
    fontFamily: "Sora-Regular",
  },
});
