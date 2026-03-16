import Header from '@/components/Header';
import MetricCard from '@/components/metriccard';
import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { FitnessCarousel } from '.';


const { width } = Dimensions.get("window");
export default function ChallengeSection() {
  return (
    <View><FitnessCarousel/>
    <View style={challengeStyles.container}>
    <Header title="Your Challenge"/>
      <Text style={challengeStyles.heading}>YOUR CHALLENGE</Text>

      <MetricCard title="Current Season" subtitle="As of 15/03/2026" value="1/4"/>
      <MetricCard title="Points Earned" subtitle="As of 15/03/2026" value="74"/>
      <MetricCard title="Badges Collected" subtitle="As of 15/03/2026" value="3"/>

      <CountdownCard />

    </View>
    </View>
  
  );
}

function CountdownCard(){
return(
<LinearGradient
colors={["#C7D1D5","#4C94B8"]}
style={challengeStyles.countdownBox}
>

<Text style={challengeStyles.countdownTitle}>
COUNTDOWN TO FINALE
</Text>

<View style={challengeStyles.timerRow}>

<View style={challengeStyles.timerMain}>
<Text style={challengeStyles.timerMainText}>20</Text>
</View>

<Text style={challengeStyles.colon}>:</Text>

<View style={challengeStyles.timer}>
<Text style={challengeStyles.timerText}>44</Text>
</View>

<View style={challengeStyles.timer}>
<Text style={challengeStyles.timerText}>05</Text>
</View>

</View>

<View style={challengeStyles.timerLabels}>
<Text>Hours</Text>
<Text>Minutes</Text>
<Text>Seconds</Text>
</View>

</LinearGradient>
);
}


const challengeStyles = StyleSheet.create({

container:{alignItems:"center",paddingTop:80},

heading:{
fontSize:34,
fontWeight:"800",
marginBottom:40,
textShadowColor:"#6B6BFF",
textShadowOffset:{width:3,height:3}
},

countdownBox:{
marginTop:40,
width:"85%",
borderRadius:25,
padding:30,
alignItems:"center"
},

countdownTitle:{
fontSize:20,
fontWeight:"800",
marginBottom:20
},

timerRow:{
flexDirection:"row",
alignItems:"center"
},

timerMain:{
backgroundColor:"#E8E0FF",
borderRadius:10,
padding:20
},

timerMainText:{
fontSize:36,
fontWeight:"700",
color:"#6B4DBB"
},

timer:{
backgroundColor:"#EAEAF2",
borderRadius:10,
padding:20,
marginHorizontal:5
},

timerText:{fontSize:30,fontWeight:"700"},

colon:{fontSize:30,fontWeight:"700",marginHorizontal:5},

timerLabels:{
flexDirection:"row",
justifyContent:"space-between",
width:"80%",
marginTop:10
}

});

{/*import { Text, View } from "react-native";

export default function Challenge() {
  return (
    <View>
      <Text>Challenge Screen</Text>
    </View>
  );
}*/}