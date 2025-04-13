import { FC, useState, useEffect } from 'react';
import { Input, Image } from 'antd';
import { useRouter } from 'next/router';

import SearchIcon from 'public/svg/search.svg';
import { MAX_LENGTH_SEARCH_INPUT } from '@common//constant';
import { WEB_URL, handleDynamicUrl } from '@common//constant/url';
import { SEARCH_TAB_KEY } from 'pages/search';
import { selectStoreInfo } from 'redux/preference/selector';
import { useAppSelector } from '@common//customHook/store';
import { checkCustomTheme } from 'utils';

const { Search } = Input;

type SearchBar = {
  placeholder?: string;
  focusOut?: () => void;
  onCloseDrawer?: () => void;
};

const SearchBar: FC<SearchBar> = ({ placeholder, focusOut, onCloseDrawer }) => {
  const store = useAppSelector(selectStoreInfo);
  const router = useRouter();
  const [searchValue, setSearchValue] = useState('');
  const { locale, asPath } = router;
  const isCustomTheme = checkCustomTheme(asPath);
  const { value, ...data } = router.query;

  const onSearch = () => {
    if (searchValue) {
      router.push(
        {
          pathname: handleDynamicUrl(store?.domain, WEB_URL.SEARCH),
          query: {
            ...data,
            value: searchValue.trim(),
            tab: SEARCH_TAB_KEY.NFT,
          },
        },
        undefined,
        { locale },
      );
      onCloseDrawer && onCloseDrawer();
    }
  };

  useEffect(() => {
    setSearchValue(`${value || ''}`);
  }, [value]);

  return (
    <div className={isCustomTheme ? 'lagrange-search-bar' : 'search-bar'}>
      <Search
        onChange={(e) => setSearchValue(e.target.value)}
        placeholder={placeholder}
        enterButton={<Image preview={false} src={SearchIcon} alt="Search" />}
        onBlur={focusOut}
        onSearch={onSearch}
        value={searchValue}
        maxLength={MAX_LENGTH_SEARCH_INPUT}
      />
    </div>
  );
};

export default SearchBar;
