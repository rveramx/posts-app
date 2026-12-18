import { AppText } from "@/components/app-text";
import { useLocalSearchParams } from "expo-router";

export default function PostScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <AppText>Post {id}</AppText>;
}
