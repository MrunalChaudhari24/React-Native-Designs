import { useState } from "react";
import { Text, View, StyleSheet, TextInput, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  useFonts,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";

// Log In screen
export default function Page2() {
  const router = useRouter();
  const [phone, setPhone] = useState("");

  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      {/* Logo (placeholder - replace with your real logo image later) */}
      <View style={styles.logoCircle}>
        <Text style={styles.logoText}>MM</Text>
      </View>
      <Text style={styles.brand}>MINI MOVER</Text>

      <Text style={styles.heading}>Log In</Text>
      <Text style={styles.label}>
        Mobile Number <Text style={styles.star}>*</Text>
      </Text>

      {/* Phone input */}
      <View style={styles.inputBox}>
        <Text style={styles.countryCode}>+91</Text>
        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          maxLength={10}
          placeholder="Enter mobile number"
          placeholderTextColor="#B0B0B0"
        />
      </View>
      <Text style={styles.hint}>
        We will send you One Time Password on this Number
      </Text>

      {/* Send OTP button */}
      <Pressable style={styles.buttonWrap} onPress={() => router.push("/page3")}>
        <LinearGradient
          colors={["#6D3FD1", "#FF5E57"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Send OTP</Text>
        </LinearGradient>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  logoCircle: {
    alignSelf: "center",
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 5,
    borderColor: "#F97316",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 18,
    color: "#C2185B",
  },
  brand: {
    alignSelf: "center",
    fontFamily: "DMSans_700Bold",
    fontSize: 14,
    color: "#1A1A1A",
    marginTop: 4,
    marginBottom: 30,
  },
  heading: {
    fontFamily: "DMSans_700Bold",
    fontSize: 16,
    color: "#1F2229",
    marginBottom: 6,
  },
  label: {
    fontFamily: "DMSans_400Regular",
    fontSize: 13,
    color: "#1F2229",
    marginBottom: 8,
  },
  star: {
    color: "#E11D48",
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 50,
  },
  countryCode: {
    fontFamily: "DMSans_400Regular",
    fontSize: 15,
    color: "#B0B0B0",
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontFamily: "DMSans_500Medium",
    fontSize: 16,
    color: "#1F2229",
  },
  hint: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: "#555",
    marginTop: 8,
  },
  buttonWrap: {
    marginTop: 60,
  },
  button: {
    height: 48,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    fontFamily: "DMSans_700Bold",
    fontSize: 15,
    color: "white",
  },
});
