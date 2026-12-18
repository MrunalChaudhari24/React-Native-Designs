import { useState } from "react";
import { Text, View, StyleSheet, ScrollView, Pressable } from "react-native";
import { Stack } from "expo-router";
import {
  useFonts,
  DMSans_400Regular,
  DMSans_500Medium,
} from "@expo-google-fonts/dm-sans";

// List of questions and answers
const faqs = [
  {
    question: "How do I update my phone number?",
    answer: "Go to Profile > Edit Profile and enter your new phone number.",
  },
  {
    question: "Can I reset my password?",
    answer: "Yes. Tap 'Forgot Password' on the login screen and follow the steps.",
  },
  {
    question: "How do I acknowledge a trip?",
    answer: "Open the trip from your list and tap the 'Acknowledge' button.",
  },
  {
    question: "What to do if my vehicle is not assigned?",
    answer: "Please contact Help & Support and we will assign a vehicle for you.",
  },
  {
    question: "When will I receive my payment?",
    answer: "Payments are processed within 7 business days after trip completion.",
  },
  {
    question: "How to view payment summary?",
    answer:
      "Payments are typically processed within 7 business days after the successful completion of your trip or delivery, provided all required documents and acknowledgments are submitted on time. You can track the payment status in the Payments section of the app.",
    extra: "If there are any discrepancies or delays, please reach out to Help & Support through the app or email us at ",
    email: "support@yourapp.com",
  },
];

// FAQ screen
export default function Page4() {
  // which question is open (null = none)
  const [openIndex, setOpenIndex] = useState<number | null>(5);

  const [fontsLoaded] = useFonts({ DMSans_400Regular, DMSans_500Medium });
  if (!fontsLoaded) return null;

  const toggle = (index: number) => {
    // if already open, close it. otherwise open it
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ title: "FAQ" }} />

      {faqs.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <View key={index} style={styles.item}>
            <Pressable style={styles.header} onPress={() => toggle(index)}>
              <Text style={styles.question}>{item.question}</Text>
              <Text style={styles.arrow}>{isOpen ? "⌃" : "⌄"}</Text>
            </Pressable>

            {isOpen && (
              <View style={styles.body}>
                <Text style={styles.answer}>{item.answer}</Text>
                {item.extra && (
                  <Text style={[styles.answer, { marginTop: 12 }]}>
                    {item.extra}
                    <Text style={styles.email}>{item.email}</Text>
                  </Text>
                )}
              </View>
            )}
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  item: {
    borderTopWidth: 1,
    borderColor: "#E5E5E5",
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },
  question: {
    flex: 1,
    fontFamily: "DMSans_500Medium",
    fontSize: 14,
    color: "#1F2229",
  },
  arrow: {
    fontSize: 16,
    color: "#1F2229",
    marginLeft: 8,
  },
  body: {
    paddingBottom: 16,
  },
  answer: {
    fontFamily: "DMSans_400Regular",
    fontSize: 12,
    lineHeight: 18,
    color: "#555",
  },
  email: {
    color: "#6D3FD1",
  },
});
