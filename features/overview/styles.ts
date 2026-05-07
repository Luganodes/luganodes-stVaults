import styled from 'styled-components';
import { Block } from '@lidofinance/lido-ui';

import { devicesHeaderMedia } from 'styles/global';
import { glassSurfaceCss } from 'styles/glass-surface';

export const OverviewContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 868px;
  margin: 0 auto;
`;

export const Content = styled(Block)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spaceMap.xl}px;
  width: 100%;
  padding: ${({ theme }) => theme.spaceMap.xl}px;
  border-radius: ${({ theme }) => theme.borderRadiusesMap.xl}px;
  overflow: clip;
  ${glassSurfaceCss};

  @media ${devicesHeaderMedia.tablet} {
    padding: ${({ theme }) => theme.spaceMap.md}px;
  }
`;
