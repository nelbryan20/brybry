import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function Logo() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/ustpdark.png")} // replace with your logo file
        style={styles.image}
      />
      <Text style={styles.text}>
        
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
     alignItems: "center", 
     marginBottom: 40
     },
  image: { 
    width: 80, 
    height: 80, 
    marginBottom: 5 
  },
  text: { 
    fontSize: 23, 
    fontFamily: "Sora-Bold" 
  },
  orange: { 
    color: "#FCB315" 
  },
  white: { 
    color: "#fff" },
});
