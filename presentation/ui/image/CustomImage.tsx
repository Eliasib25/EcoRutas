import React from "react";
import { Image, ImageProps, ImageSourcePropType, View } from "react-native";

interface Props extends ImageProps {
  source: ImageSourcePropType;
  width: number;
  height: number;
  className?: string;
}

const CustomImage = ({ width, height, source, className }: Props) => {
  return (
    <View>
      <Image
        source={source}
        style={{ width: width, height: height }}
        className={className}
        resizeMode="cover"
      />
    </View>
  );
};

export default CustomImage;
