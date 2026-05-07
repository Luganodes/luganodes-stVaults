import styled from 'styled-components';
import { Heading, Block } from '@lidofinance/lido-ui';
import { devicesHeaderMedia } from 'styles/global';
import { glassSurfaceCss } from 'styles/glass-surface';

export const Title = styled(Heading)`
  font-size: ${({ theme }) => theme.fontSizesMap.xl}px;
  line-height: 28px;
  color: ${({ theme }) => theme.colors.text};
`;

export const Wrapper = styled(Block)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${({ theme }) => theme.spaceMap.lg}px;
  width: 100%;
  padding: ${({ theme }) => theme.spaceMap.xl}px;
  overflow: clip;
  border-radius: ${({ theme }) => theme.borderRadiusesMap.lg}px;
  ${glassSurfaceCss};

  @media ${devicesHeaderMedia.tablet} {
    padding: ${({ theme }) => theme.spaceMap.md}px;
  }
`;

export const Content = styled.div`
  display: flex;
  align-items: center;
  gap: 52px;
`;
