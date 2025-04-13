import { wrapper } from 'redux/configStore';
import { GetServerSideProps } from 'next';
import { WEB_URL } from '@common//constant/url';
import { getStoreInfoApi } from 'services/Config';
import { getFullStoreDomain } from 'utils';

const Sitemap = () => {};

export default Sitemap;

const listPath = [
  {
    priority: '1.0',
    path: '',
  },
  {
    priority: '0.8',
    path: WEB_URL.DISCOVER,
  },
  {
    priority: '0.8',
    path: WEB_URL.BLOG,
  },
  {
    priority: '0.8',
    path: WEB_URL.ACTIVITY,
  },
];

export const getServerSideProps: GetServerSideProps = wrapper.getServerSideProps(() => async ({ res, req }) => {
  const host = req?.headers?.host || '';
  const data = await getStoreInfoApi(host);
  const { domain, advanceSEO } = data?.data || {};
  const { sitemapStatus } = advanceSEO || {};
  const fullDomain = getFullStoreDomain(domain);

  if (!sitemapStatus) {
    return {
      redirect: {
        permanent: false,
        destination: WEB_URL.PAGE404,
      },
    };
  }
  let listUrl = '';
  listPath.forEach((item: any) => {
    listUrl += `<url>
    <loc>${fullDomain}${item.path}</loc>
    <changefreq>daily</changefreq>
    <priority>${item.priority}</priority>
    </url>
    `;
  });

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/1.0">
  ${listUrl}
  </urlset>
`;

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
});
