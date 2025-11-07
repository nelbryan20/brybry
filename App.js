import React from "react";
import { SafeAreaView, } from "react-native";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#ffffffff" }}>
      
      <LoginScreen />
    </SafeAreaView>
  );
}
