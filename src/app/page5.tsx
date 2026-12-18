import { Text, View, StyleSheet, ScrollView, Pressable } from "react-native";
import { Stack, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import {
  useFonts,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";

const PURPLE = "#6D3FD1";

// Menu groups. "route" = page to open when tapped (optional)
const sections = [
  {
    title: "Company Masters",
    items: [
      { label: "Material Catalogue", icon: "shapes" },
      { label: "Point Of Contacts", icon: "people" },
      { label: "Business Locations", icon: "business" },
    ],
  },
  {
    title: "Knowledge",
    items: [
      { label: "Dashboard", icon: "stats-chart", route: "/page3" },
      { label: "Contract", icon: "document-text" },
      { label: "FAQ", icon: "help-circle", route: "/page4" },
    ],
  },
  {
    title: "Other",
    items: [
      { label: "Legal", icon: "help-circle" },
      { label: "Support", icon: "call" },
      { label: "About Company", icon: "information-circle" },
    ],
  },
];

// More screen
export default function Page5() {
  const router = useRouter();

  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });
  if (!fontsLoaded) return null;

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen
        options={{
          title: "More",
          headerRight: () => (
            <Ionicons name="notifications-outline" size={22} color="#1F2229" />
          ),
        }}
      />

      {/* Profile */}
      <View style={styles.profile}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>ELITE</Text>
        </View>
        <View>
          <Text style={styles.name}>Elite Infra</Text>
          <Text style={styles.info}>+91 8129301031</Text>
          <Text style={styles.info}>info@eliteinfra.com</Text>
        </View>
      </View>

      {/* Menu */}
      {sections.map((section) => (
        <View key={section.title}>
          <Text style={styles.sectionTitle}>{section.title}</Text>

          {section.items.map((item) => (
            <Pressable
              key={item.label}
              style={styles.row}
              onPress={() => item.route && router.push(item.route as any)}
            >
              <Ionicons name={item.icon as any} size={22} color={PURPLE} />
              <Text style={styles.rowText}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color="#777" />
            </Pressable>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  profile: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
  },
  avatar: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#1A1A1A",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#C62828",
    fontFamily: "DMSans_700Bold",
    fontSize: 11,
  },
  name: {
    fontFamily: "DMSans_700Bold",
    fontSize: 16,
    color: PURPLE,
    textDecorationLine: "underline",
    marginBottom: 4,
  },
  info: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: "#1F2229",
    marginTop: 2,
  },
  sectionTitle: {
    fontFamily: "DMSans_400Regular",
    fontSize: 11,
    color: "#888",
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderColor: "#EEE",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    height: 52,
  },
  rowText: {
    flex: 1,
    fontFamily: "DMSans_500Medium",
    fontSize: 14,
    color: "#1F2229",
    marginLeft: 14,
  },
});
