import { wrapper } from 'redux/configStore';
import { GetServerSideProps } from 'next';

import { getStoreInfoApi } from 'services/Config';
import { getFullStoreDomain } from 'utils';

const DefaultRobotTxt = () => {};

export default DefaultRobotTxt;

export const getServerSideProps: GetServerSideProps = wrapper.getServerSideProps(() => async (ctx) => {
  const { req, res } = ctx;
  const host = req?.headers?.host || '';

  const data = await getStoreInfoApi(host);
  const fullDomain = getFullStoreDomain(data?.data?.domain);

  const robotTxtContent = `# *
User-agent: *
Allow: /

# Host
Host: ${fullDomain}

# Sitemaps
Sitemap:${fullDomain}/sitemap.xml
Sitemap:${fullDomain}/sitemap-post.xml
`;
  res.setHeader('Content-Type', 'text/plain');
  res.write(robotTxtContent);
  res.end();

  return {
    props: {},
  };
});
