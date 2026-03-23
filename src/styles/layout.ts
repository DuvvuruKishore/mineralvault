export const headerStyles = {
  wrapper: 'fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-xl border-b border-gray-800',
  inner: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
  content: 'flex items-center justify-between h-16',
  logo: 'flex items-center gap-3',
  logoIcon: 'w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center',
  logoText: 'text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent',
  nav: 'hidden md:flex items-center gap-1',
  navLink: 'px-3 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all duration-200',
  navLinkActive: 'px-3 py-2 rounded-lg text-sm font-medium text-amber-400 bg-amber-400/10',
  mobileMenuButton: 'md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800',
  rightSection: 'flex items-center gap-4',
  searchButton: 'p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/50 transition-colors',
  liveIndicator: 'flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20',
  liveDot: 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse',
  liveText: 'text-xs font-medium text-emerald-400',
};

export const sidebarStyles = {
  wrapper: 'fixed left-0 top-16 bottom-0 w-64 bg-gray-900/95 backdrop-blur-xl border-r border-gray-800 z-40 transform transition-transform duration-300',
  inner: 'flex flex-col h-full py-6',
  nav: 'flex-1 px-3 space-y-1',
  navItem: 'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all duration-200',
  navItemActive: 'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-amber-400 bg-amber-400/10',
  navIcon: 'w-5 h-5',
  footer: 'px-4 py-4 border-t border-gray-800',
};
