import { FC } from 'react';
import {
  GPL3_LICENSE_URL,
  PRIVACY_POLICY_URL,
  SOURCE_CODE_URL,
  TERMS_OF_SERVICE_URL,
  UPSTREAM_SOURCE_URL,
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
      <FooterLink data-testid="privacyNotice" href={PRIVACY_POLICY_URL}>
        Privacy Notice
      </FooterLink>
      <LinkDivider />
      <FooterLink
        data-testid="sourceCodeLink"
        href={SOURCE_CODE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        Source code (GPL-3)
      </FooterLink>
      <LinkDivider />
      <FooterLink
        data-testid="gplLicenseLink"
        href={GPL3_LICENSE_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        GPL-3.0 license
      </FooterLink>
      <LinkDivider />
      <FooterLink
        data-testid="modifiedFromLink"
        href={UPSTREAM_SOURCE_URL}
        target="_blank"
        rel="noopener noreferrer"
        $marginRight="auto"
      >
        Modified from Lido stVaults Widget in 2026
      </FooterLink>
      <LinkToIpfs />
      {/* <Version data-testid="appVersion" href={link}>
        {label}
      </Version> */}
      <FooterDivider />
    </FooterStyle>
  );
};
