import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import cx from 'classnames';
import { getReadingTime, stripHtml } from 'utils';
import { BLOG_DATE_FORMAT } from '@common//constant';

export const BlogExportDate = ({ data }: { data: any }) => {
  const { t } = useTranslation('common');
  const { createdAt: date, content: des } = data || {};
  return (
    <div className={cx('blog-card__date')}>
      {date && format(new Date(date), BLOG_DATE_FORMAT)}
      <span
        className="blog-card__reading"
        dangerouslySetInnerHTML={{ __html: t('blog.reading', { time: getReadingTime(des) }) }}
      />
    </div>
  );
};

const BlogCardInfo = ({ className, noDate, data }: { className?: any; noDate?: boolean; data: any }) => {
  const { title, content } = data || {};
  const description = stripHtml(content);

  return (
    <div className={cx('blog-card__info', className)}>
      <div className={cx('blog-card__title')}>{title}</div>
      <div className={cx('blog-card__des')}>{description}</div>
      {!noDate && <BlogExportDate data={data} />}
    </div>
  );
};
export default BlogCardInfo;
