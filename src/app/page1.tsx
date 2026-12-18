import { Text, View, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  useFonts,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";

// Splash screen
export default function Page1() {
  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    // Gradient: white at top -> light lavender at bottom
    <LinearGradient colors={["#FFFFFF", "#EEF0FF"]} style={styles.container}>
      {/* Logo (placeholder - replace with your real logo image later) */}
      <View style={styles.logoCircle}>
        <Text style={styles.logoText}>MM</Text>
      </View>
      <Text style={styles.brand}>MINI MOVER</Text>

      <Text style={styles.welcome}>WELCOME TO{"\n"}SHIPPER APP</Text>
      <Text style={styles.tagline}>Safe travels and happy driving!</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: "#F97316",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 24,
    color: "#C2185B",
  },
  brand: {
    fontFamily: "DMSans_700Bold",
    fontSize: 18,
    color: "#1A1A1A",
    marginTop: 8,
    marginBottom: 40,
  },
  welcome: {
    fontFamily: "DMSans_500Medium",
    fontSize: 24,
    lineHeight: 30,
    textAlign: "center",
    color: "#1F2229",
  },
  tagline: {
    fontFamily: "DMSans_400Regular",
    fontSize: 14,
    color: "#10B981",
    marginTop: 10,
  },
});
