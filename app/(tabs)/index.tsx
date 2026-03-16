import RankPopup from "@/app/(tabs)/popup";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useState } from "react";
import { Dimensions, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";
import Carousel from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");

const data = [
  { id: 1, title: "Weekly Stats", color: "#5E60CE" },
  { id: 2, title: "Leaderboard", color: "#4EA8DE" },
  { id: 3, title: "Challenges", color: "#9D4EDD" },
];


export default function DashboardScreen() {
  return (
    <View style={{ flex: 1 }}>

      <FitnessCarousel />  {/* background */}

      <LinearGradient colors={["#CFCFCF88", "#9A9A9A88"]} style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>

          <Text style={styles.heading}>WELCOME{"\n"}RUNNER!</Text>

          <LeaderboardCard />

          <Text style={styles.sectionTitle}>YOUR CURRENT PROGRESS</Text>

          <ProgressCircle />

          <Text style={styles.sectionTitle}>IN DETAIL STATS</Text>

          <StatsPanel />

        </ScrollView>
      </LinearGradient>

    </View>
  );
}

function LeaderboardCard() {
  const [popUp, setPopUp] = useState(false)
  return (
    <Pressable onPress= {()=> router.push("/popup")}>
       
    <View style={styles.leaderboardContainer}>
      
      <View style={styles.leaderboardLeft}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>A</Text>
        </View>

        <View>
          <Text style={styles.leaderboardTitle}>Leaderboard</Text>
          <Text style={styles.leaderboardSub}>As of 15/03/2026</Text>
        </View>
      </View>

      <LinearGradient
        colors={["#C7B9F6", "#5E32E8"]}
        style={styles.scoreBox}
      >
        <Text style={styles.scoreText}>33/88</Text>
      </LinearGradient>
{popUp && <RankPopup onClose={() => setPopUp(false)} />}
    </View></Pressable>
  );
}

function ProgressCircle() {
  return (
    <AnimatedCircularProgress
      size={170}
      width={16}
      fill={22}
      tintColor="#6B4DBB"
      backgroundColor="#D9D2E9"
      lineCap="round"
      rotation={0}
      style={{ marginVertical: 25 }}
    >
      {(fill) => (
        <View style={styles.progressTextContainer}>
          <Text style={styles.progressMain}>22%</Text>
          <Text style={styles.progressSub}>out of</Text>
          <Text style={styles.progressMain}>100%</Text>
        </View>
      )}
    </AnimatedCircularProgress>
  );
}

function StatsPanel() {
  return (
    <LinearGradient
      colors={["#B9C8CF", "#4A9CC4"]}
      style={styles.statsContainer}
    >
      <Pressable onPress={() => router.push("/challenge")}>
      <StatCard title="IRL-1" subtitle="Challenge" />
      </Pressable>
      <Pressable onPress={() => router.push("/tier")}>
      <StatCard title="T1" subtitle="My Tier" />
      </Pressable>
      <Pressable onPress={() => router.push("/metrics")}>
      <StatCard title="62" subtitle="Distance Ran" />
      </Pressable>
    </LinearGradient>
  );
}

function StatCard({ title, subtitle }) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.icon}>🕒</Text>
      <Text style={styles.statTitle}>{title}</Text>
      <Text style={styles.statSubtitle}>{subtitle}</Text>
    </View>
  );
}

export function FitnessCarousel() {
  return (
    <View style={styles.carouselBackground}>
      <Carousel
        width={width}
        height={888}
        data={data}
        loop
        autoPlay
        scrollAnimationDuration={4000}
        renderItem={({ item }) => (
          <View
            style={[
              styles.carouselBackgroundCard,
              { backgroundColor: item.color }
            ]}
          />
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({

  container: {
    flex: 1
  },

  content: {
    alignItems: "center",
    paddingTop: 80,
    paddingBottom: 60
  },

  heading: {
    fontSize: 36,
    fontWeight: "800",
    textAlign: "center",
    color: "black",
    textShadowColor: "#5C6FFF",
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
    marginBottom: 30
  },

  sectionTitle: {
    fontSize: 18,
    letterSpacing: 2,
    marginTop: 35,
    marginBottom: 15,
    color: "#003C5A",
    textShadowColor: "#2DA4D6",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0
  },

  leaderboardContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "85%",
    backgroundColor: "#E8E3EC",
    borderRadius: 20,
    overflow: "hidden"
  },

  leaderboardLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    padding: 15
  },

  avatar: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: "#D6CCE8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12
  },

  avatarText: {
    fontSize: 16,
    fontWeight: "600"
  },

  leaderboardTitle: {
    fontSize: 16,
    fontWeight: "600"
  },

  leaderboardSub: {
    fontSize: 13,
    color: "#555"
  },

  scoreBox: {
    justifyContent: "center",
    paddingHorizontal: 20,
    height: "100%"
  },

  scoreText: {
    fontSize: 20,
    fontWeight: "700"
  },

  progressTextContainer: {
    alignItems: "center"
  },

  progressMain: {
    fontSize: 20,
    fontWeight: "700"
  },

  progressSub: {
    fontSize: 14
  },

  statsContainer: {
    flexDirection: "row",
    width: "85%",
    padding: 25,
    borderRadius: 30,
    justifyContent: "space-between"
  },

  statCard: {
    backgroundColor: "#ECECEC",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
    width: 80
  },

  icon: {
    fontSize: 28,
    marginBottom: 10
  },

  statTitle: {
    fontSize: 20,
    fontWeight: "700"
  },

  statSubtitle: {
    fontSize: 13
  },

  card: {
    flex: 1,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  cardText: {
    color: "white",
    fontSize: 22,
    fontWeight: "700",
  },

  carouselBackground: {
  position: "absolute",
  width: "100%",
  height: "100%",
},

carouselBackgroundCard: {
  width: "100%",
  height: "100%",
},
});