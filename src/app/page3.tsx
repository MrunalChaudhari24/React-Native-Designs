import { Text, View, StyleSheet, ScrollView } from "react-native";
import { Stack } from "expo-router";
import {
  useFonts,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_700Bold,
} from "@expo-google-fonts/dm-sans";

// Small colored card at the top (e.g. Shipping Spend)
function TopCard({ value, label, bg, border }: any) {
  return (
    <View style={[styles.topCard, { backgroundColor: bg, borderColor: border }]}>
      <Text style={styles.topValue}>{value}</Text>
      <Text style={styles.topLabel}>{label}</Text>
    </View>
  );
}

// Small white box inside a section (e.g. Created 120)
function StatBox({ label, value }: any) {
  return (
    <View style={styles.statBox}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

// Dashboard screen
export default function Page3() {
  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_700Bold,
  });

  if (!fontsLoaded) return null;

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <Stack.Screen options={{ title: "Dashboard" }} />

      {/* Date filter */}
      <View style={styles.filter}>
        <Text style={styles.filterText}>Last 7 days</Text>
        <Text style={styles.filterText}>⌄</Text>
      </View>

      {/* Top 4 colored cards */}
      <View style={styles.padding}>
        <View style={styles.row}>
          <TopCard value="₹18,450" label="Shipping Spend" bg="#FFF4D6" border="#F5C542" />
          <TopCard value="₹2,500" label="Pending Payments" bg="#F1E8FF" border="#A47CF0" />
        </View>
        <View style={styles.row}>
          <TopCard value="120" label="Shipments Created" bg="#DDF3E0" border="#6CC77A" />
          <TopCard value="15" label="Active Shipments" bg="#D8F3FB" border="#4FC3E0" />
        </View>

        {/* Shipment Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shipment Summary</Text>
          <View style={styles.row}>
            <StatBox label="Created" value="120" />
            <StatBox label="Delivered" value="108" />
          </View>
          <View style={styles.row}>
            <StatBox label="In Transit" value="9" />
            <StatBox label="Cancelled" value="3" />
          </View>
        </View>

        {/* Performance */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Performance</Text>
          <View style={styles.row}>
            <StatBox label="Delivered On-Time" value="98%" />
            <StatBox label="Delayed Shipments" value="2%" />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F7",
  },
  padding: {
    paddingHorizontal: 16,
  },
  filter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    paddingHorizontal: 16,
    height: 44,
    marginBottom: 16,
  },
  filterText: {
    fontFamily: "DMSans_500Medium",
    fontSize: 14,
    color: "#1F2229",
  },
  row: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  topCard: {
    flex: 1,
    height: 70,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  topValue: {
    fontFamily: "DMSans_700Bold",
    fontSize: 18,
    color: "#1F2229",
  },
  topLabel: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: "#333",
    marginTop: 2,
  },
  section: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 14,
    marginTop: 8,
    marginBottom: 8,
  },
  sectionTitle: {
    fontFamily: "DMSans_700Bold",
    fontSize: 16,
    color: "#1F2229",
    marginBottom: 12,
  },
  statBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 8,
    padding: 10,
  },
  statLabel: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    color: "#666",
  },
  statValue: {
    fontFamily: "DMSans_700Bold",
    fontSize: 18,
    color: "#1F2229",
    marginTop: 4,
  },
});
