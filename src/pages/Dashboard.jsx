import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useTransactions } from '../hooks/useTransactions'
import Sidebar from '../components/Sidebar'
import MobileNav from '../components/MobileNav'
import TopNav from '../components/TopNav'
import Categories from '../components/Categories'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import SpendingChart from '../components/SpendingChart'
import {
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CreditCardIcon,
  BanknotesIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline'

export default function Dashboard() {
  const { user, signOut } = useAuth()
  const { transactions } = useTransactions()
  const [activeTab, setActiveTab] = useState('dashboard')

  const handleSignOut = async () => {
    await signOut()
  }

  // Calculate statistics
  const calculateStats = () => {
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    // Filter transactions for current month
    const thisMonthTransactions = transactions.filter((txn) => {
      const txnDate = new Date(txn.transaction_date)
      return (
        txnDate.getMonth() === currentMonth &&
        txnDate.getFullYear() === currentYear
      )
    })

    // Previous month
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear
    const lastMonthTransactions = transactions.filter((txn) => {
      const txnDate = new Date(txn.transaction_date)
      return (
        txnDate.getMonth() === lastMonth &&
        txnDate.getFullYear() === lastMonthYear
      )
    })

    // Calculate totals
    const totalIncome = thisMonthTransactions
      .filter((txn) => txn.type === 'income')
      .reduce((sum, txn) => sum + parseFloat(txn.amount), 0)

    const totalExpenses = thisMonthTransactions
      .filter((txn) => txn.type === 'expense')
      .reduce((sum, txn) => sum + parseFloat(txn.amount), 0)

    const lastMonthExpenses = lastMonthTransactions
      .filter((txn) => txn.type === 'expense')
      .reduce((sum, txn) => sum + parseFloat(txn.amount), 0)

    const balance = totalIncome - totalExpenses

    // Calculate percentage change
    const expenseChange = lastMonthExpenses > 0
      ? ((totalExpenses - lastMonthExpenses) / lastMonthExpenses) * 100
      : 0

    // Calculate savings rate
    const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100) : 0

    // Get top spending category
    const categorySpending = {}
    thisMonthTransactions
      .filter((txn) => txn.type === 'expense')
      .forEach((txn) => {
        const catName = txn.categories?.name || 'Uncategorized'
        categorySpending[catName] = (categorySpending[catName] || 0) + parseFloat(txn.amount)
      })

    const topCategory = Object.entries(categorySpending)
      .sort((a, b) => b[1] - a[1])[0]

    return {
      totalIncome,
      totalExpenses,
      balance,
      expenseChange,
      savingsRate,
      topCategory,
      transactionCount: thisMonthTransactions.length
    }
  }

  const {
    totalIncome,
    totalExpenses,
    balance,
    expenseChange,
    savingsRate,
    topCategory,
    transactionCount
  } = calculateStats()

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-[#0a0a0a]">
      {/* Sidebar - Hidden on mobile */}
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Nav */}
        <TopNav />

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
          <div className="max-w-7xl mx-auto p-4 sm:p-6">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {activeTab === 'dashboard' && 'Dashboard'}
                {activeTab === 'transactions' && 'Transactions'}
                {activeTab === 'categories' && 'Categories'}
                {activeTab === 'settings' && 'Settings'}
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {activeTab === 'dashboard' && 'Overview of your finances'}
                {activeTab === 'transactions' && 'Manage your transactions'}
                {activeTab === 'categories' && 'Organize your categories'}
                {activeTab === 'settings' && 'Configure your preferences'}
              </p>
            </div>

            {/* Dashboard Content */}
            {activeTab === 'dashboard' && (
              <>
                {/* Main Balance Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  {/* Total Balance - Larger Card */}
                  <div className="md:col-span-2 bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          Total Balance
                        </p>
                        <h2 className={`text-5xl font-semibold mt-2 ${
                          balance >= 0
                            ? 'text-gray-900 dark:text-white'
                            : 'text-red-500 dark:text-red-400'
                        }`}>
                          {formatCurrency(balance)}
                        </h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                          This month
                        </p>
                      </div>
                      <div className={`p-3 rounded-xl ${
                        balance >= 0
                          ? 'bg-green-50 dark:bg-green-500/10'
                          : 'bg-red-50 dark:bg-red-500/10'
                      }`}>
                        {balance >= 0 ? (
                          <ArrowTrendingUpIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
                        ) : (
                          <ArrowTrendingDownIcon className="w-6 h-6 text-red-600 dark:text-red-400" />
                        )}
                      </div>
                    </div>

                    {/* Income/Expense Mini Cards */}
                    <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-[#2c2c2e]">
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Income</p>
                        <p className="text-xl font-semibold text-green-600 dark:text-green-400 mt-1">
                          {formatCurrency(totalIncome)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Expenses</p>
                        <p className="text-xl font-semibold text-red-600 dark:text-red-400 mt-1">
                          {formatCurrency(totalExpenses)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions Card */}
                  <div className="bg-gradient-to-br from-blue-500 to-blue-600 dark:from-[#0a84ff] dark:to-[#0066cc] rounded-2xl p-6 text-white">
                    <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                    <div className="space-y-3">
                      <button
                        onClick={() => setActiveTab('transactions')}
                        className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl px-4 py-3 text-sm font-medium transition-colors text-left"
                      >
                        + Add Transaction
                      </button>
                      <button
                        onClick={() => setActiveTab('categories')}
                        className="w-full bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl px-4 py-3 text-sm font-medium transition-colors text-left"
                      >
                        + New Category
                      </button>
                    </div>
                  </div>
                </div>

                {/* Stats Grid - NEW */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
                  {/* Transactions Count */}
                  <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          Transactions
                        </p>
                        <p className="text-2xl font-semibold text-gray-900 dark:text-white mt-2">
                          {transactionCount}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          This month
                        </p>
                      </div>
                      <div className="p-3 bg-blue-50 dark:bg-blue-500/10 rounded-xl">
                        <CreditCardIcon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                      </div>
                    </div>
                  </div>

                  {/* Savings Rate */}
                  <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          Savings Rate
                        </p>
                        <p className="text-2xl font-semibold text-gray-900 dark:text-white mt-2">
                          {savingsRate.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Of income
                        </p>
                      </div>
                      <div className="p-3 bg-green-50 dark:bg-green-500/10 rounded-xl">
                        <BanknotesIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
                      </div>
                    </div>
                  </div>

                  {/* Expense Change */}
                  <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          vs Last Month
                        </p>
                        <p className={`text-2xl font-semibold mt-2 ${
                          expenseChange > 0
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-green-600 dark:text-green-400'
                        }`}>
                          {expenseChange > 0 ? '+' : ''}{expenseChange.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          Spending
                        </p>
                      </div>
                      <div className={`p-3 rounded-xl ${
                        expenseChange > 0
                          ? 'bg-red-50 dark:bg-red-500/10'
                          : 'bg-green-50 dark:bg-green-500/10'
                      }`}>
                        {expenseChange > 0 ? (
                          <ArrowTrendingUpIcon className="w-6 h-6 text-red-600 dark:text-red-400" />
                        ) : (
                          <ArrowTrendingDownIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Top Category */}
                  <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                          Top Spending
                        </p>
                        <p className="text-lg font-semibold text-gray-900 dark:text-white mt-2 truncate">
                          {topCategory ? topCategory[0] : 'N/A'}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {topCategory ? formatCurrency(topCategory[1]) : '-'}
                        </p>
                      </div>
                      <div className="p-3 bg-purple-50 dark:bg-purple-500/10 rounded-xl">
                        <ChartBarIcon className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Charts and Lists */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                  <SpendingChart />
                  <TransactionList />
                </div>
              </>
            )}

            {/* Transactions Tab */}
            {activeTab === 'transactions' && (
              <div className="space-y-6">
                <TransactionForm />
                <TransactionList />
              </div>
            )}

            {/* Categories Tab */}
            {activeTab === 'categories' && (
              <div>
                <Categories />
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Settings
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  Settings coming soon...
                </p>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
