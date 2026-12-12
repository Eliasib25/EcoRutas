import React from "react";
import { Image, ImageSourcePropType, Text, View } from "react-native";

interface Props {
  image: ImageSourcePropType;
  title: string;
  backgroundColor: string;
}

const RecyclingBin = ({ image, title, backgroundColor }: Props) => {
  return (
    <View
      className={`items-center gap-2 p-4 rounded-2xl w-[31%] mb-4 ${backgroundColor}`}
    >
      <Image source={image} className="w-20 h-20" resizeMode="contain" />
      <Text
        numberOfLines={2}
        adjustsFontSizeToFit
        className="text-base font-semibold text-center"
      >
        {title}
      </Text>
    </View>
  );
};

export default RecyclingBin;
