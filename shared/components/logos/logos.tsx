import { FC, HTMLAttributes, SVGProps } from 'react';
import Link from 'next/link';
import { useTheme } from 'styled-components';

import { config } from 'config';

import { LogoLidoStyle, LogoSvgFrame } from './styles';
import { ReactComponent as LuganodesLogoDarkBg } from './luganodes_light.svg';
import { ReactComponent as LuganodesLogoLightBg } from './luganodes_dark.svg';

export type LogoComponent = FC<Omit<SVGProps<SVGSVGElement>, 'ref'>>;

const { rootOrigin } = config;

export const LogoLido: FC<HTMLAttributes<HTMLDivElement>> = (props) => {
  const theme = useTheme();
  const LogoSvg =
    theme.name === 'dark' ? LuganodesLogoDarkBg : LuganodesLogoLightBg;

  return (
      <Link href={rootOrigin}>
        <LogoSvgFrame>
          <LogoSvg style={{ width: '89px', height: '20px', marginTop: '2px' }} data-testid="lidoLogo" aria-label="Luganodes" />
        </LogoSvgFrame>
      </Link>
  );
};
