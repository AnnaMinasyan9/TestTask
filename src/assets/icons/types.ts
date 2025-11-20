import { SvgProps as SvgNativeProps } from 'react-native-svg/src/elements/Svg';

export type IconName =
  |'Home'
  |'Payments'
  |'History'
  |'Analytics'
  |'Chats'
  |'Profile'
  |'Plus'
  |'Viza'
  |'Next'
  |'Qr'
  |'Travel'
  |'Delivery'
  |'Bonuses'
  |'Support'
  |"Back"
  |'Check';

export type IconProps = {
  name: IconName;
} & SvgProps;

export type SvgProps = SvgNativeProps;
