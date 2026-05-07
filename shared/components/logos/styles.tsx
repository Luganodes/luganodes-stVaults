import styled from 'styled-components';

/** ~14px cap height; viewBox 862×150. Sizing lives here only — do not set width/height on the SVG in JSX. */
const LOGO_MAX_W = (24 * 862) / 150;

export const LogoSvgFrame = styled.span`
  display: inline-block;
  flex-shrink: 0;
  box-sizing: border-box;
  line-height: 0;
  width: min(${LOGO_MAX_W}px, calc(100vw - 220px));
  max-width: 100%;
  aspect-ratio: 862 / 150;
  overflow: hidden;

  svg {
    display: block !important;
    box-sizing: border-box !important;
    width: 100% !important;
    height: 100% !important;
  }

  .ln-mark {
    fill: #be1e2e !important;
  }

  .ln-wordmark {
    fill: var(--lido-color-text) !important;
  }
`;

export const LogoLidoStyle = styled.div`
  overflow: visible;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
  cursor: pointer;

  a {
    display: inline-flex;
    align-items: center;
    line-height: 0;
    flex-shrink: 0;
  }

  ${({ theme }) => theme.mediaQueries.lg} {
    justify-content: flex-start;
  }
`;
