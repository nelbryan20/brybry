import React, { useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import Logo from "../components/Logo";
import InputField from "../components/InputField";
import Button from "../components/Button";
import Footer from "../components/Footer";

export default function SignupScreen() {
  const [username, setUsername] = useState("halimawkungmagmahal143");
  const [email, setEmail] = useState("hiveapp.ustp.edu.ph");
  const [password, setPassword] = useState("hesoyam");
  const [confirmPassword, setConfirmPassword] = useState("hesoyam");

  return (
    <View style={styles.container}>
      {/* Logo */}
      <Logo />

      {/* Title */}
      <Text style={styles.title}>Create An Account</Text>

      {/* Input Fields */}
      <InputField
        label="Username"
        value={username}
        onChangeText={setUsername}
        placeholder="Enter username"
      />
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
      <InputField
        label="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholder="Confirm password"
        secureTextEntry
      />

      {/* Sign Up Button */}
      <Button title="SIGN UP" onPress={() => console.log("Sign up pressed")} />

      {/* Footer */}
      <View style={styles.footerText}>
        <Text style={styles.footer}>
          Have an account already? <Text style={styles.link}>Log in</Text>
        </Text>
      </View>

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D47",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontFamily: "Sora-Bold",
    color: "#fff",
    marginBottom: 20,
  },
  footerText: {
    marginTop: 10,
  },
  footer: {
    color: "#fff",
    fontFamily: "Sora-Regular",
  },
  link: {
    color: "#1DA1F2",
  },
});
