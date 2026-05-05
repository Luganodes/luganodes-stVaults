import styled from 'styled-components';
import { Container, Link } from '@lidofinance/lido-ui';

import { LogoLido } from 'shared/components/logos/logos';

import { ReactComponent as ExternalLinkIcon } from 'assets/icons/external-link-icon.svg';
import { devicesHeaderMedia } from 'styles/global';

export const FooterStyle = styled(Container)`
  grid-area: footer;
  position: relative;
  box-sizing: border-box;
  color: var(--lido-color-text);
  display: flex;
  row-gap: 12px;
  flex-wrap: wrap;

  width: 100%;
  max-width: var(--footer-max-width);
  padding: var(--footer-desktop-padding-y) var(--footer-desktop-padding-x);

  @media ${devicesHeaderMedia.mobile} {
    margin-bottom: calc(var(--footer-mobile-margin-bottom) + 50px);
    padding: var(--footer-mobile-padding-x) var(--footer-mobile-padding-y);
    justify-content: center;
  }
`;

type FooterLinkProps = {
  $marginRight?: string;
};

export const FooterLink = styled(Link)<FooterLinkProps>`
  display: flex;
  align-items: center;
  line-height: 20px;
  vertical-align: middle;
  color: #be1e2e;
  font-size: ${({ theme }) => theme.fontSizesMap.xxs}px;
  font-weight: 400;

  ${({ $marginRight }) => ($marginRight ? `margin-right:${$marginRight}` : '')};

  &:visited {
    color: #be1e2e;
    &:hover {
      color: #d42836;
      opacity: 1;
      svg {
        path {
          fill: #d42836;
        }
      }
    }
  }

  &:hover {
    color: #d42836;
    svg {
      path {
        fill: #d42836;
      }
    }
  }
`;

export const LinkDivider = styled.div`
  background: var(--lido-color-border);
  width: 1px;
  margin: 2px 16px;
`;

export const LogoLidoStyle = styled(LogoLido)`
  margin-right: ${({ theme }) => theme.spaceMap.xxl}px;
`;

export const FooterDivider = styled.div`
  position: absolute;
  top: 0;
  left: var(--footer-desktop-padding-x);
  width: calc(100% - var(--footer-desktop-padding-x) * 2);
  height: 1px;
  background: var(--lido-color-popupMenuItemBgActiveHover);
  opacity: 0.12;

  @media ${devicesHeaderMedia.mobile} {
    display: none;
  }
`;

export const Version = styled(FooterLink)`
  margin-left: 20px;
  padding: 2px 5px;
  border-radius: ${({ theme }) => theme.borderRadiusesMap.xs}px;
  background: rgba(122, 138, 160, 0.1);
`;

export const ExternalLinkIconFooter = styled(ExternalLinkIcon).attrs({
  width: 10,
  height: 10,
  viewBox: '0 0 12 12',
})`
  padding: 5px;
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  path {
    fill: currentColor;
  }
`;
