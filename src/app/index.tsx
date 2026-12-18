import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Stack, useRouter, type Href } from "expo-router";
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type IconName = React.ComponentProps<typeof Ionicons>["name"];

const PAGES: { route: Href; title: string; subtitle: string; icon: IconName }[] = [
  { route: "/page1", title: "Page 1", subtitle: "Splash screen", icon: "rocket-outline" },
  { route: "/page2", title: "Page 2", subtitle: "Explore the next screen", icon: "compass-outline" },
  { route: "/page3", title: "Page 3", subtitle: "Explore the next screen", icon: "layers-outline" },
  { route: "/page4", title: "Page 4", subtitle: "Explore the next screen", icon: "grid-outline" },
  { route: "/page5", title: "Page 5", subtitle: "Explore the next screen", icon: "sparkles-outline" },
];

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.root}>
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={["#1E1B4B", "#4338CA", "#6D28D9"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.hero}
      >
        <SafeAreaView edges={["top"]} style={styles.heroInner}>
          <View style={styles.badge}>
            <Ionicons name="logo-react" size={16} color="#C7D2FE" />
            <Text style={styles.badgeText}>React Native</Text>
          </View>
          <Text style={styles.title}>Welcome to the{"\n"}World of React Native</Text>
          <Text style={styles.subtitle}>
            Pick a screen below to start exploring.
          </Text>
        </SafeAreaView>
        <View style={styles.circleLarge} />
        <View style={styles.circleSmall} />
      </LinearGradient>

      <ScrollView
        style={styles.sheet}
        contentContainerStyle={styles.sheetContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionLabel}>SCREENS</Text>

        {PAGES.map((p) => (
          <Pressable
            key={p.title}
            onPress={() => router.push(p.route)}
            android_ripple={{ color: "#E0E7FF" }}
            style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
          >
            <LinearGradient
              colors={["#6366F1", "#8B5CF6"]}
              style={styles.iconWrap}
            >
              <Ionicons name={p.icon} size={22} color="#fff" />
            </LinearGradient>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>{p.title}</Text>
              <Text style={styles.cardSub}>{p.subtitle}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#A5B4FC" />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F6FF" },
  hero: {
    paddingBottom: 56,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: "hidden",
  },
  heroInner: { paddingHorizontal: 24, paddingTop: 24 },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 18,
  },
  badgeText: { color: "#E0E7FF", fontSize: 12, fontWeight: "600", letterSpacing: 0.5 },
  title: {
    color: "#fff",
    fontSize: 30,
    fontWeight: "800",
    lineHeight: 38,
    letterSpacing: -0.5,
  },
  subtitle: { color: "#C7D2FE", fontSize: 15, marginTop: 10, lineHeight: 22 },
  circleLarge: {
    position: "absolute",
    right: -60,
    top: -50,
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "rgba(255,255,255,0.07)",
  },
  circleSmall: {
    position: "absolute",
    right: 50,
    bottom: -30,
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  sheet: { flex: 1 },
  sheetContent: { padding: 20, paddingBottom: 40, gap: 12 },
  sectionLabel: {
    color: "#6B7280",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 4,
    marginLeft: 4,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 14,
    gap: 14,
    shadowColor: "#4338CA",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  cardPressed: { transform: [{ scale: 0.98 }], opacity: 0.9 },
  iconWrap: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  cardText: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: "700", color: "#1E1B4B" },
  cardSub: { fontSize: 13, color: "#6B7280", marginTop: 2 },
});
