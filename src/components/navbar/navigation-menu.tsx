'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

type NavigationMenuType = {
  path: string;
  name: string;
};

const menuObject: NavigationMenuType[] = [
  { path: '/', name: 'Home' },
  { path: '/about', name: 'About' },
  { path: '/about/team', name: 'Team' },
  { path: '/product', name: 'Product' }
]

export default function NavigationMenu() {
  const pathName = usePathname() || '/';
  const [open, setOpen] = useState(false);

  const renderLink = (menu: NavigationMenuType, extra?: string) => {
    const isActive =
      menu.path === '/'
        ? pathName === menu.path
        : pathName === menu.path || pathName.startsWith(`${menu.path}`);

    const base =
      'px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150';
    const active = 'text-red-600 border-b-2 border-red-600';
    const inactive = 'text-gray-800 hover:text-red-500';

    return (
      <Link
        key={menu.path}
        href={menu.path}
        className={`${base} ${isActive ? active : inactive} ${extra || ''}`}
        onClick={() => setOpen(false)}
        aria-current={isActive ? 'page' : undefined}
      >
        {menu.name}
      </Link>
    );
  };

  return (
    <nav className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-6">\
            <div className="hidden md:flex md:items-center md:space-x-1">
              {menuObject.map((menu) => renderLink(menu))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
