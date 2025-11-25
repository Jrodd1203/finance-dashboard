import {
  HomeIcon,
  ArrowsRightLeftIcon,
  FolderIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline'

export default function Sidebar({ activeTab, onTabChange }) {
  const navigation = [
    { name: 'Dashboard', icon: HomeIcon, id: 'dashboard' },
    { name: 'Transactions', icon: ArrowsRightLeftIcon, id: 'transactions' },
    { name: 'Categories', icon: FolderIcon, id: 'categories' },
    { name: 'Settings', icon: Cog6ToothIcon, id: 'settings' },
  ]

  return (
    <div className="hidden md:flex w-64 bg-white dark:bg-[#1c1c1e] border-r border-gray-200 dark:border-[#2c2c2e] flex-col h-screen">
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 dark:bg-[#0a84ff] rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <span className="text-xl font-semibold text-gray-900 dark:text-white">
            Finance
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3">
        <ul className="space-y-1">
          {navigation.map((item) => {
            const isActive = activeTab === item.id
            return (
              <li key={item.name}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                    ${
                      isActive
                        ? 'bg-blue-50 dark:bg-[#0a84ff]/10 text-blue-600 dark:text-[#0a84ff]'
                        : 'text-gray-700 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-[#2c2c2e]'
                    }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.name}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
