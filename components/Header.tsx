import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function Header({ title }: { title: string }) {
  return (
    <View style={styles.container}>
      
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={26} color="white" />
      </Pressable>

      <Text style={styles.title}>{title}</Text>

    </View>
  );
}

const styles = StyleSheet.create({

container:{
  width:"100%",
  flexDirection:"row",
  alignItems:"center",
  paddingTop:60,
  paddingHorizontal:20,
  marginBottom:20,
  color: "#f0f0f0"
},

backButton:{
  marginRight:15
},

title:{
  fontSize:26,
  fontWeight:"800",
  color:"white"
}

});