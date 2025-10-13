import { View, Animated, Text } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';

export default function ProgressBar({ progress = 0, height = 10, activeColor = '#E53E3E', inActiveColor = '#A0AEC0' }) {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (width === 0) return;

    const toValue = -width + (width * progress) / 100;

    Animated.timing(animatedValue, {
      toValue,
      duration: 300,
      delay: 300,
      useNativeDriver: true,
    }).start();
  }, [progress, width]);

  return (
    <>
      <View
        onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        style={{
          height,
          backgroundColor: inActiveColor,
          borderRadius: height,
          overflow: 'hidden',
        }}
      >
        <Animated.View
          style={{
            height,
            backgroundColor: activeColor,
            borderRadius: height,
            width: '100%',
            position: 'absolute',
            top: 0,
            left: 0,
            transform: [{ translateX: animatedValue }],
          }}
        />
      </View>
    </>
  );
}
