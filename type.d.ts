import type { ImageSourcePropType } from "react-native";

declare global {
  interface TableIconProps {
    focused: bolean;
    icon: ImageSourcePropType;
  }
}

export {};