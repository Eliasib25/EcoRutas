import React from "react";
import { Image, ImageProps, ImageSourcePropType, View } from "react-native";
import ThemedText from "../theme/components/themed-text";

interface Props extends ImageProps {
  imageSource: ImageSourcePropType;
  title: string;
}

const RecyclingInformation = ({ imageSource, title }: Props) => {
  return (
    <View className="items-center gap-2 mt-6 w-1/3">
      <Image source={imageSource} style={{ objectFit: "cover" }} />

      <ThemedText
        numberOfLines={2}
        adjustsFontSizeToFit
        className="text-center text-lg"
      >
        {title}
      </ThemedText>
    </View>
  );
};

export default RecyclingInformation;
