import { useMemo } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';

import { isEmpty } from 'lodash-es';

import { APP_NAME } from '#constants';
import { ROUTE } from '#constants';
import { useFullscreen, useLocalization } from '#hooks';
import { useAppSelector } from '#store';
import { selectBookmarksData } from '#store/slices';

import HeaderNav from './header-nav';
import { getNavConfig } from './header.utils';

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  const { isFullscreenEnabled, isFullscreen, toggleFullscreen } =
    useFullscreen();

  const dic = useLocalization();

  const noBookmarks = isEmpty(useAppSelector(selectBookmarksData));

  const navConfig = useMemo(
    () =>
      getNavConfig({
        dic,
        navigate,
        noBookmarks,
        location,
        isFullscreen,
        isFullscreenEnabled,
        onFullscreen: toggleFullscreen,
      }),
    [
      dic,
      navigate,
      noBookmarks,
      location,
      isFullscreen,
      isFullscreenEnabled,
      toggleFullscreen,
    ],
  );

  return (
    <header className="header flex items-center justify-between text-2xl p-2 sm:p-4">
      <Link
        to={ROUTE.HOME}
        className="text-primary hover:text-accent flex items-center gap-2"
      >
        <img src="./logo192.png" alt={`${APP_NAME} logo`} className="h-5 w-5" />
        <span>{APP_NAME}</span>
      </Link>
      <HeaderNav data={navConfig} />
    </header>
  );
}

export default Header;
