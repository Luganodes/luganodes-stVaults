import styled from 'styled-components';

import { FormController } from 'shared/hook-form/form-controller';
import { DataTableRow } from '@lidofinance/lido-ui';

import { glassSurfaceCss } from 'styles/glass-surface';

type FormControllerType = typeof FormController;

export const FormControllerStyled: FormControllerType = styled(FormController)`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spaceMap.md}px;

  // styles from Block — glass panel (vault table theme)
  font-weight: 400;
  font-size: 12px;
  line-height: 20px;
  border-radius: 20px;
  margin: 0;
  padding: 32px;
  box-shadow: none;
  color: var(--lido-color-textSecondary);
  overflow: clip;
  ${glassSurfaceCss};
`;

export const DataTableRowStyled: typeof DataTableRow = styled(DataTableRow)`
  margin: 0;
  background: transparent;
`;
