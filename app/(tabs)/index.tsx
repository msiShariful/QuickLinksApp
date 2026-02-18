import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

interface QuickLink {
  name: string;
  url: string;
  color: string;
}

const quickLinks: QuickLink[] = [
  {
    name: "GeeksForGeeks",
    url: "https://www.geeksforgeeks.org",
    color: "#2F8D46",
  },
  {
    name: "TutorialsPoint",
    url: "https://www.tutorialspoint.com",
    color: "#FF6B35",
  },
];

export default function HomeScreen() {
  const router = useRouter();

  const handleLinkPress = (url: string, name: string) => {
    router.push({
      pathname: "/webview-modal",
      params: { url, name },
    });
  };

  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ThemedView style={styles.headerContainer}>
          <ThemedText type="title">Quick Links</ThemedText>
          <ThemedText style={styles.subtitle}>
            Access your favorite learning resources
          </ThemedText>
        </ThemedView>

        <View style={styles.linksGrid}>
          {quickLinks.map((link) => (
            <TouchableOpacity
              key={link.name}
              style={[styles.linkCard, { borderLeftColor: link.color }]}
              onPress={() => handleLinkPress(link.url, link.name)}
              activeOpacity={0.7}
            >
              <View style={[styles.linkIcon, { backgroundColor: link.color }]}>
                <ThemedText style={styles.linkIconText}>
                  {link.name.charAt(0)}
                </ThemedText>
              </View>
              <View style={styles.linkContent}>
                <ThemedText type="subtitle">{link.name}</ThemedText>
                <ThemedText style={styles.linkUrl} numberOfLines={1}>
                  {link.url.replace("https://", "").replace("www.", "")}
                </ThemedText>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
  },
  headerContainer: {
    marginBottom: 30,
    marginTop: 10,
  },
  subtitle: {
    marginTop: 8,
    opacity: 0.7,
  },
  linksGrid: {
    gap: 16,
  },
  linkCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    gap: 16,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  linkIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
  },
  linkIconText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
  linkContent: {
    flex: 1,
  },
  linkUrl: {
    marginTop: 4,
    opacity: 0.6,
    fontSize: 12,
  },
});
