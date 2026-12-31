import type { ImageSourcePropType } from "react-native";
import { icons } from "./icons";

type Tab = {
  name: string;
  title: string;
  icon: ImageSourcePropType;
};

export const tabs = [
  { name: "index", title: "Home", icon: icons.notion },
  { name: "subscriptions", title: "Subscriptions", icon: icons.expoBadge },
  { name: "insights", title: "Insights", icon: icons.claude },
  { name: "settings", title: "Settings", icon: icons.androidIcon },
] satisfies Tab[];