import type { FC } from 'react';

import { AddressInputHookForm } from 'shared/hook-form/controls';
import { CREATE_VAULT_LOCKED_ADDRESS_FIELDS } from 'features/create-vault/create-vault-form/constants';

import type { CreateFormInputProps } from './types';

export const AddressInput: FC<CreateFormInputProps> = ({
  name,
  placeholder,
}) => {
  const isReadOnly = CREATE_VAULT_LOCKED_ADDRESS_FIELDS.has(name);

  return (
    <AddressInputHookForm
      showRightDecorator={false}
      fieldName={name}
      placeholder={placeholder}
      readOnly={isReadOnly}
    />
  );
};
