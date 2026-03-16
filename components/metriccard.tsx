import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function MetricCard({ title, subtitle, value }) {
  return (
    <View style={styles.card}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Text>A</Text>
        </View>

        <View>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardSub}>{subtitle}</Text>
        </View>
      </View>

      <LinearGradient
        colors={["#B8A9E3", "#5E32E8"]}
        style={styles.valueBox}
      >
        <Text style={styles.valueText}>{value}</Text>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  card:{
    flexDirection:"row",
    backgroundColor:"#E7E2EC",
    borderRadius:18,
    overflow:"hidden",
    width:"85%",
    marginBottom:25
  },

  left:{
    flexDirection:"row",
    alignItems:"center",
    flex:1,
    padding:15
  },

  avatar:{
    width:40,
    height:40,
    borderRadius:20,
    backgroundColor:"#D5CBE7",
    alignItems:"center",
    justifyContent:"center",
    marginRight:10
  },

  cardTitle:{fontSize:16,fontWeight:"600"},
  cardSub:{fontSize:13,color:"#555"},

  valueBox:{justifyContent:"center",paddingHorizontal:20},
  valueText:{fontSize:20,fontWeight:"700"}
});