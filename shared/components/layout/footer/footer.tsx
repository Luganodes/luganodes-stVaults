import { FC } from 'react';
import {
  PRIVACY_POLICY_URL,
  TERMS_OF_SERVICE_URL,
} from 'consts/external-links';

import { FooterStyle, FooterLink, FooterDivider, LinkDivider } from './styles';
import { LinkToIpfs } from './link-to-ipfs';

// const getVersionInfo = () => {
//   const { version, branch } = buildInfo;
//   const repoBaseUrl = 'https://github.com/lidofinance/staking-vault-widget';
//   if (version === 'REPLACE_WITH_VERSION')
//     return {
//       label: 'dev',
//       link: repoBaseUrl,
//     };
//   if (version === branch + ':-unknown')
//     return {
//       label: 'preview',
//       link: `${repoBaseUrl}/tree/${branch}`,
//     };
//   if (version === 'staging' || version === 'dev') {
//     return {
//       label: version,
//       link: `${repoBaseUrl}/tree/${branch}`,
//     };
//   }
//   return {
//     label: `v${version}`,
//     link: `${repoBaseUrl}/releases/tag/${version}`,
//   };
// };

export const Footer: FC = () => {
  return (
    <FooterStyle size="full" forwardedAs="footer">
      <FooterLink data-testid="termsOfUse" href={TERMS_OF_SERVICE_URL}>
        Terms of Use
      </FooterLink>
      <LinkDivider />
      <FooterLink
        data-testid="privacyNotice"
        href={PRIVACY_POLICY_URL}
        $marginRight="auto"
      >
        Privacy Notice
      </FooterLink>
      <LinkToIpfs />
      {/* <Version data-testid="appVersion" href={link}>
        {label}
      </Version> */}
      <FooterDivider />
    </FooterStyle>
  );
};
