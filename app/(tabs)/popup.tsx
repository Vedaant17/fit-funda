import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function RankPopup({ onClose }) {
  return (
    <View style={styles.overlay}>

      <View style={styles.popup}>

        <Pressable style={styles.closeButton} onPress={onClose}>
          <Text style={{fontSize:18}}>✕</Text>
        </Pressable>

        <Text style={styles.title}>YOUR RANK</Text>

        <Text style={styles.rank}>33/88</Text>

        <View style={styles.details}>
          <Text>• Rank 1:- 111 KM</Text>
          <Text>• Rank 88:- 8 KM</Text>
          <Text>• Distance to next rank:- 4 KM</Text>
        </View>

        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Go to Events</Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

overlay:{
  position:"absolute",
  top:0,
  left:0,
  right:0,
  bottom:0,
  backgroundColor:"fuchsia",
  justifyContent:"center",
  alignItems:"center"
},

popup:{
  width:"80%",
  backgroundColor:"#F2F2F2",
  borderRadius:20,
  padding:30,
  alignItems:"center"
},

closeButton:{
  position:"absolute",
  top:10,
  right:10
},

title:{
  fontSize:24,
  fontWeight:"600"
},

rank:{
  fontSize:50,
  fontWeight:"800",
  marginVertical:20
},

details:{
  alignItems:"flex-start",
  marginBottom:25
},

button:{
  backgroundColor:"#333",
  paddingVertical:12,
  paddingHorizontal:50,
  borderRadius:8
},

buttonText:{
  color:"white"
}

});