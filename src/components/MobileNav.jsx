import {
  HomeIcon,
  ArrowsRightLeftIcon,
  FolderIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/outline'

export default function MobileNav({ activeTab, onTabChange }) {
  const navigation = [
    { name: 'Dashboard', icon: HomeIcon, id: 'dashboard' },
    { name: 'Transactions', icon: ArrowsRightLeftIcon, id: 'transactions' },
    { name: 'Categories', icon: FolderIcon, id: 'categories' },
    { name: 'Settings', icon: Cog6ToothIcon, id: 'settings' },
  ]

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-[#1c1c1e] border-t border-gray-200 dark:border-[#2c2c2e] safe-area-inset-bottom z-50">
      <nav className="flex justify-around">
        {navigation.map((item) => {
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center gap-1 px-4 py-3 flex-1 transition-colors ${
                isActive
                  ? 'text-blue-600 dark:text-[#0a84ff]'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs font-medium">{item.name}</span>
            </button>
          )
        })}
      </nav>
    </div>
  )
}
