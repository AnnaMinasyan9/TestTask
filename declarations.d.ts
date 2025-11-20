declare module '*.svg' {
  import type { ComponentProps } from 'react';
  import React from 'react';
  import Svg from 'react-native-svg';

  type SvgProps = ComponentProps<typeof Svg>;

  const content: React.FC<SvgProps>;
  export default content;
}
