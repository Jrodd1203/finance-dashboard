import { MagnifyingGlassIcon, SunIcon, MoonIcon, BellIcon } from '@heroicons/react/24/outline'
import { Switch } from '@headlessui/react'
import { useTheme } from '../contexts/ThemeContext'
import { useAuth } from '../contexts/AuthContext'

export default function TopNav() {
  const { isDark, toggleTheme } = useTheme()
  const { user, signOut } = useAuth()

  return (
    <div className="h-16 bg-white dark:bg-[#1c1c1e] border-b border-gray-200 dark:border-[#2c2c2e] flex items-center justify-between px-6">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Search transactions..."
            className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-[#2c2c2e] border border-transparent rounded-lg text-sm
              text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#0a84ff] focus:border-transparent"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle - Fixed */}
        <Switch
          checked={isDark}
          onChange={toggleTheme}
          className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#0a84ff] ${
            isDark ? 'bg-[#2c2c2e]' : 'bg-gray-200'
          }`}
        >
          <span className="sr-only">Toggle theme</span>
          <div
            className={`${
              isDark ? 'translate-x-7' : 'translate-x-1'
            } inline-flex h-6 w-6 transform items-center justify-center rounded-full transition-transform ${
              isDark ? 'bg-[#0a84ff]' : 'bg-white'
            }`}
          >
            {isDark ? (
              <MoonIcon className="w-3.5 h-3.5 text-white" />
            ) : (
              <SunIcon className="w-3.5 h-3.5 text-yellow-500" />
            )}
          </div>
        </Switch>

        {/* Notifications */}
        <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#2c2c2e] transition-colors">
          <BellIcon className="w-5 h-5 text-gray-700 dark:text-gray-400" />
        </button>

        {/* User Menu */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              {user?.email?.split('@')[0] || 'User'}
            </div>
            <button
              onClick={signOut}
              className="text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            >
              Sign out
            </button>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
            <span className="text-white text-sm font-medium">
              {user?.email?.[0]?.toUpperCase() || 'U'}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
