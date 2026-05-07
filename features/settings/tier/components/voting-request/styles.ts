import styled from 'styled-components';
import { Button } from '@lidofinance/lido-ui';

import { glassSurfaceCss } from 'styles/glass-surface';

export const RequestWrapper = styled.div`
  display: flex;
  flex-direction: column;
  border-radius: 16px;
  overflow: clip;
  ${glassSurfaceCss};
`;

export const HeadingSection = styled.section`
  display: flex;
  flex-direction: column;
  padding: ${({ theme }) => theme.spaceMap.xxl}px;
  padding-bottom: ${({ theme }) => theme.spaceMap.lg}px;
`;

export const ExpiresContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spaceMap.xs}px;
`;

export const ButtonStyled = styled(Button)`
  border-radius: 16px;
  border-top-left-radius: 0px;
  border-top-right-radius: 0px;
`;
