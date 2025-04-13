import { wrapper } from 'redux/configStore';
import { GetServerSideProps } from 'next';
import { getBlogListApi } from 'services/Blog';
import { getStoreInfoApi } from 'services/Config';
import { WEB_URL } from '@common//constant/url';
import { getFullStoreDomain } from 'utils';

const SitemapPost = () => {};

export default SitemapPost;

export const getServerSideProps: GetServerSideProps = wrapper.getServerSideProps(() => async ({ res, req }) => {
  const host = req?.headers?.host || '';
  const data = await getStoreInfoApi(host);
  const { domain, advanceSEO } = data?.data || {};
  const { sitemapPostStatus } = advanceSEO || {};
  const fullDomain = getFullStoreDomain(domain);

  if (!sitemapPostStatus) {
    return {
      redirect: {
        permanent: false,
        destination: WEB_URL.PAGE404,
      },
    };
  }

  let listUrl = '';
  try {
    const res = await getBlogListApi({ limit: 999999999, offset: 0, host });
    if (res?.meta?.code === 0) {
      const listRecord = res?.data?.records || [];
      listRecord.forEach((item: any) => {
        listUrl += `<url>
            <loc>${fullDomain}/blog/${item.url}</loc>
            <changefreq>daily</changefreq>
            <priority>0.8</priority>
            <lastmod>${item.createdAt}</lastmod>
            </url>`;
      });
    }
  } catch (e) {
    console.log('e :>> ', e);
  }
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/1.0">
  <url>
  <loc>${fullDomain}/blog</loc>
  <changefreq>daily</changefreq>
  <priority>0.8</priority>
  </url>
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
