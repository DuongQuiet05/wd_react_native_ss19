import { CategoryList } from "@/components/home/CategoryList";
import { FeaturedCarousel } from "@/components/home/FeaturedCarousel";
import { LatestPosts } from "@/components/home/LatestPosts";
import { Category } from "@/interface/category.interface";
import { FeaturedPost, LatestPost } from "@/interface/post.interface";
import { Ionicons } from "@expo/vector-icons";
import { Stack } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// --- DỮ LIỆU FIX CỨNG ---
const FEATURED_POSTS: FeaturedPost[] = [
  {
    id: "1",
    title: "10 Mẹo hay để tối ưu hiệu năng React Native",
    author: "Ngọ Văn Quý",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1z3WO2y5h7YkHljxIsvwuOxP21OE_8tnedA&s",
  },
  {
    id: "2",
    title: "Xây dựng UI/UX đẹp mắt với Expo Router",
    author: "Ngọ Văn Quý",
    image:
      "https://hoanghamobile.com/tin-tuc/wp-content/uploads/2024/10/tai-anh-phong-canh-dep-thump.jpg",
  },
  {
    id: "3",
    title: "Quản lý State hiệu quả trong ứng dụng lớn",
    author: "Ngọ Văn Quý",
    image:
      "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=2070&auto=format&fit=crop",
  },
];

const CATEGORIES: Category[] = [
  { name: "React Native", icon: "logo-react" },
  { name: "UI/UX", icon: "color-palette-outline" },
  { name: "JavaScript", icon: "logo-javascript" },
  { name: "Performance", icon: "flash-outline" },
];

const LATEST_POSTS: LatestPost[] = [
  {
    id: "4",
    title: "So sánh Redux Toolkit và TanStack Query",
    author: "Ngọ Văn Quý",
    authorAvatar: "https://i.pravatar.cc/150?u=a1",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop",
    date: "15 Th10, 2025",
  },
  {
    id: "5",
    title: "Kỹ thuật lazy loading trong React Native",
    author: "Ngọ Văn Quý",
    authorAvatar: "https://i.pravatar.cc/150?u=a2",
    image:
      "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2070&auto=format&fit=crop",
    date: "14 Th10, 2025",
  },
];

// --- MÀN HÌNH CHÍNH ---z

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Khám phá</Text>
          <TouchableOpacity>
            <Ionicons name="search-outline" size={26} color="#333" />
          </TouchableOpacity>
        </View>
        <FeaturedCarousel posts={FEATURED_POSTS} />
        <CategoryList categories={CATEGORIES} />
        <LatestPosts posts={LATEST_POSTS} />
        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: 28, fontWeight: "bold" },
});
