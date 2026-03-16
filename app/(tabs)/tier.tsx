import Header from '@/components/Header';
import MetricCard from '@/components/metriccard';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import { FitnessCarousel } from '.';


export default function TierStepSection() {
  return (
    <View><FitnessCarousel/>
    <View style={tierStyles.container}>
      <Header title="Current Tier"/>
      <Text style={tierStyles.heading}>TIER 1: STEP</Text>

      <MetricCard
        title="Distance Ran(kms)"
        subtitle="As of 15/03/2026"
        value="62/100"
      />

      <MetricCard
        title="Average Pace"
        subtitle="As of 15/03/2026"
        value="7:20"
      />

      <Text style={tierStyles.pointsHeading}>WANT MORE POINTS?</Text>

      <EventsPanel />
    </View>
    </View>
  );
}

function EventsPanel() {
  const events = ["Event 1", "Event 2", "Event 3"];

  return (
    <View style={tierStyles.eventsContainer}>
      <LinearGradient
        colors={["#B18AE5", "#7A5CE6"]}
        style={tierStyles.eventsHeader}
      >
        <Text style={{fontSize:18}}>←</Text>
        <Text style={tierStyles.eventsTitle}>Events near you</Text>
        <Text style={{fontSize:18}}>✕</Text>
      </LinearGradient>

      {events.map((event, index) => (
        <View key={index} style={tierStyles.eventRow}>
          <View style={tierStyles.avatar}>
            <Text>A</Text>
          </View>

          <View>
            <Text style={tierStyles.eventTitle}>{event}</Text>
            <Text style={tierStyles.eventDesc}>Event Description</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const tierStyles = StyleSheet.create({

container:{alignItems:"center", paddingTop:80},

heading:{
fontSize:34,
fontWeight:"800",
marginBottom:40,
textShadowColor:"#6B6BFF",
textShadowOffset:{width:3,height:3}
},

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
valueText:{fontSize:20,fontWeight:"700"},

pointsHeading:{
marginTop:25,
fontSize:20,
fontWeight:"800",
textShadowColor:"#4B4BFF",
textShadowOffset:{width:2,height:2}
},

eventsContainer:{
marginTop:20,
width:"85%",
backgroundColor:"#EEE",
borderRadius:20,
overflow:"hidden"
},

eventsHeader:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
padding:15
},

eventsTitle:{fontSize:18,fontWeight:"600"},

eventRow:{
flexDirection:"row",
alignItems:"center",
padding:15
},

eventTitle:{fontSize:16,fontWeight:"600"},
eventDesc:{fontSize:13,color:"#555"}

});

{/*import { Text, View } from "react-native";

export default function Challenge() {
  return (
    <View>
      <Text>Challenge Screen</Text>
    </View>
  );
}*/}