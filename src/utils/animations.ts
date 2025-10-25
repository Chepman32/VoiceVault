import { Easing } from 'react-native-reanimated';

export const easings = {
  linear: Easing.linear,
  easeIn: Easing.ease,
  easeOut: Easing.out(Easing.ease),
  easeInOut: Easing.inOut(Easing.ease),
  spring: Easing.elastic(1),
  bounce: Easing.bounce,
  bezier: Easing.bezier(0.25, 0.1, 0.25, 1),
};

export const springConfig = {
  damping: 15,
  mass: 1,
  stiffness: 150,
  overshootClamping: false,
  restDisplacementThreshold: 0.01,
  restSpeedThreshold: 2,
};

export const timingConfig = {
  duration: 300,
  easing: easings.easeInOut,
};

export const animationDurations = {
  fast: 200,
  normal: 300,
  slow: 500,
};
