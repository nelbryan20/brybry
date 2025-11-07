import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";

export default function Footer() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.text}>
        Don’t have an account?{" "}
       <Text style={styles.link}>Sign up now</Text>
      </Text>
      
      <Image
        source={require("../assets/ustpdark.png")} // university logo
        style={styles.logo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
     alignItems: "center",
      marginTop: 20 
  },

  text:{ 
    color:"#fff", 
    fontFamily: "Sora-Regular" 
  },

  link:{ 
    color: "#1DA1F2" 
  },

  logo:{ 
    width: 100, 
    height: 50, 
    marginTop:150, 
    resizeMode: "contain" 
  },
});
