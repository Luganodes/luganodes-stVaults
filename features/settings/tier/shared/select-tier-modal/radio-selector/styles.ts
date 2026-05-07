import styled, { css } from 'styled-components';
import { Check } from '@lidofinance/lido-ui';

import { glassSurfaceCss } from 'styles/glass-surface';

export const CheckStyled = styled(Check)`
  display: none;
  fill: ${({ theme }) => theme.colors.background};
  width: 24px;
  height: 24px;
  aspect-ratio: 1 / 1;
  border-radius: 50%;
  background-color: ${({ theme }) => theme.colors.text};
`;

const tierSelectorStyles = css`
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spaceMap.md}px;
  border-radius: 10px;
  margin-bottom: ${({ theme }) => theme.spaceMap.md}px;
  overflow: clip;
  ${glassSurfaceCss};

  &:last-child {
    margin-bottom: 0;
  }
`;

export const Selector = styled.div`
  ${tierSelectorStyles};
`;

export const SelectorLabel = styled.label`
  ${tierSelectorStyles};

  &:hover {
    background: ${({ theme }) =>
      theme.name === 'dark'
        ? 'rgba(255, 255, 255, 0.08)'
        : 'rgba(255, 255, 255, 0.55)'};
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }

  &:has(input[type='radio']:checked) {
    background: ${({ theme }) =>
      theme.name === 'dark'
        ? 'rgba(255, 255, 255, 0.06)'
        : 'rgba(255, 255, 255, 0.55)'};
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);

    & > svg {
      display: inline-flex;
    }
  }

  & > input[type='radio'] {
    display: none;
  }
`;
