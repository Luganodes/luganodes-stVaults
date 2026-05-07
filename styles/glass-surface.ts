import { css, type DefaultTheme } from 'styled-components';

type ThemeProps = { theme: DefaultTheme };

/** Matches vault table (`features/home/vault-table`) frosted panel. */
export const glassSurfaceCss = css<ThemeProps>`
  isolation: isolate;
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);

  ${({ theme }) =>
    theme.name === 'dark'
      ? css`
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow:
            0 4px 24px rgba(0, 0, 0, 0.35),
            inset 0 1px 0 rgba(255, 255, 255, 0.06);
        `
      : css`
          background: rgba(255, 255, 255, 0.42);
          border: 1px solid rgba(255, 255, 255, 0.65);
          box-shadow:
            0 4px 24px rgba(15, 22, 36, 0.08),
            inset 0 1px 0 rgba(255, 255, 255, 0.85);
        `}
`;
