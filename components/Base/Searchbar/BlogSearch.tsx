import { FC } from 'react';
import { Input, Image } from 'antd';
import { useRouter } from 'next/router';
import { trim } from 'lodash';

import SearchIcon from 'public/svg/search.svg';
import { MAX_LENGTH_SEARCH_INPUT } from '@common//constant';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';
const { Search } = Input;

type SearchBar = {
  placeholder?: string;
  focusOut?: () => void;
};

const BlogSearchBar: FC<SearchBar> = ({ placeholder, focusOut }) => {
  const store = useAppSelector(selectStoreInfo);

  const router = useRouter();
  const {
    locale,
    query: { search },
  } = router;

  const handleSearch = (val: any) => {
    router.push(
      {
        pathname: handleDynamicUrl(store?.domain, WEB_URL.BLOG),
        query: {
          search: trim(val),
        },
      },
      undefined,
      { locale },
    );
  };

  return (
    <div className="search-bar">
      <Search
        placeholder={placeholder}
        enterButton={<Image preview={false} src={SearchIcon} alt="Search" />}
        onBlur={focusOut}
        onSearch={handleSearch}
        defaultValue={search}
        maxLength={MAX_LENGTH_SEARCH_INPUT}
      />
    </div>
  );
};

export default BlogSearchBar;
