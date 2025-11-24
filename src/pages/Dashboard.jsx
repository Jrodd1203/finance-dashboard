import { useAuth } from '../contexts/AuthContext'

export default function Dashboard() {
  const { user, signOut } = useAuth()

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo/Title */}
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">
                Finance Dashboard
              </h1>
            </div>

            {/* User menu */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700">
                {user?.email}
              </span>
              <button
                onClick={handleSignOut}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Welcome back!
          </h2>
          <p className="text-gray-600 mt-1">
            Here's an overview of your finances
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-sm font-medium text-gray-600">Total Balance</div>
            <div className="text-3xl font-bold text-gray-900 mt-2">$0.00</div>
            <div className="text-sm text-gray-500 mt-1">No transactions yet</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-sm font-medium text-gray-600">Income</div>
            <div className="text-3xl font-bold text-green-600 mt-2">$0.00</div>
            <div className="text-sm text-gray-500 mt-1">This month</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-sm font-medium text-gray-600">Expenses</div>
            <div className="text-3xl font-bold text-red-600 mt-2">$0.00</div>
            <div className="text-sm text-gray-500 mt-1">This month</div>
          </div>
        </div>

        {/* Placeholder sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Recent Transactions
            </h3>
            <p className="text-gray-500 text-center py-8">
              No transactions yet. Add your first transaction!
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Budget Overview
            </h3>
            <p className="text-gray-500 text-center py-8">
              No budgets set. Create your first budget!
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
