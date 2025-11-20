import type { ComponentProps } from 'react';
import { FC, memo } from 'react';
import Svg from 'react-native-svg';

import { IconProps } from '../assets/icons/types';

import * as Icons from '../assets/icons/svgs';

type SvgProps = ComponentProps<typeof Svg>;

const iconsMap: Record<string, FC<SvgProps>> = Icons;

export const Icon = memo((props: IconProps) => {
  const { name, ...iconProps } = props;
  const IconComponent = name ? iconsMap[name] : null;

  return IconComponent ? <IconComponent {...iconProps} /> : null;
});
