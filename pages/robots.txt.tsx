import { wrapper } from 'redux/configStore';
import { GetServerSideProps } from 'next';

import { getStoreInfoApi } from 'services/Config';
import { WEB_URL } from '@common//constant/url';
import { getFullStoreDomain } from 'utils';

const RobotDotTxt = () => {};

export default RobotDotTxt;

export const getServerSideProps: GetServerSideProps = wrapper.getServerSideProps(() => async (ctx) => {
  const { req, res } = ctx;
  const host = req?.headers?.host || '';

  const data = await getStoreInfoApi(host);
  const { domain, advanceSEO } = data?.data || {};
  const fullDomain = getFullStoreDomain(domain);
  const { defaultRobotTxt, robotText } = advanceSEO || {};

  if (!defaultRobotTxt && !robotText) {
    return {
      redirect: {
        permanent: false,
        destination: WEB_URL.PAGE404,
      },
    };
  }

  const customRobotTxtText = robotText || '';

  const robotTxtContent = defaultRobotTxt
    ? `# *
  User-agent: *
  Allow: /
  
  # Host
  Host: ${fullDomain}
  
  # Sitemaps
  Sitemap:${fullDomain}/sitemap.xml
  Sitemap:${fullDomain}/sitemap-post.xml
`
    : customRobotTxtText;

  res.setHeader('Content-Type', 'text/plain');
  res.write(robotTxtContent);
  res.end();

  return {
    props: {},
  };
});
