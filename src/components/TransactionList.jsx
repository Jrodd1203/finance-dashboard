import { useTransactions } from '../hooks/useTransactions'
import { TrashIcon } from '@heroicons/react/24/outline'

export default function TransactionList() {
  const { transactions, loading, deleteTransaction } = useTransactions()

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this transaction?')) {
      await deleteTransaction(id)
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    // Check if date is today
    if (date.toDateString() === today.toDateString()) {
      return 'Today'
    }

    // Check if date is yesterday
    if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday'
    }

    // Otherwise format as "Mon, Jan 15"
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
  }

  // Group transactions by date
  const groupTransactionsByDate = () => {
    const grouped = {}

    transactions.forEach((txn) => {
      const dateKey = txn.transaction_date
      if (!grouped[dateKey]) {
        grouped[dateKey] = []
      }
      grouped[dateKey].push(txn)
    })

    // Convert to array and sort by date (newest first)
    return Object.entries(grouped).sort((a, b) => {
      return new Date(b[0]) - new Date(a[0])
    })
  }

  if (loading) {
    return (
      <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Recent Transactions
        </h2>
        <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
          Loading...
        </div>
      </div>
    )
  }

  const groupedTransactions = groupTransactionsByDate()

  return (
    <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
        Recent Transactions
      </h2>

      {transactions.length === 0 ? (
        <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
          No transactions yet
        </div>
      ) : (
        <div className="space-y-6">
          {groupedTransactions.map(([date, txns]) => (
            <div key={date}>
              {/* Date Header */}
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                  {formatDate(date)}
                </h3>
                <div className="flex-1 h-px bg-gray-200 dark:bg-[#2c2c2e]"></div>
              </div>

              {/* Transactions for this date */}
              <div className="space-y-2">
                {txns.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="group flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-[#2c2c2e] transition-colors"
                  >
                    {/* Left side - Icon & Details */}
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {/* Category Icon */}
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor:
                            (transaction.categories?.color || '#6366f1') + '15',
                        }}
                      >
                        <span className="text-lg">
                          {transaction.categories?.icon || '💰'}
                        </span>
                      </div>

                      {/* Transaction Info */}
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-gray-900 dark:text-white text-sm truncate">
                          {transaction.categories?.name || 'Unknown'}
                        </div>
                        {transaction.description && (
                          <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                            {transaction.description}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right side - Amount & Actions */}
                    <div className="flex items-center gap-3">
                      <div
                        className={`text-sm font-semibold ${
                          transaction.type === 'income'
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-red-600 dark:text-red-400'
                        }`}
                      >
                        {transaction.type === 'income' ? '+' : '-'}
                        {formatCurrency(transaction.amount)}
                      </div>

                      <button
                        onClick={() => handleDelete(transaction.id)}
                        className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                      >
                        <TrashIcon className="w-4 h-4 text-red-600 dark:text-red-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Transaction Count */}
      {transactions.length > 0 && (
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-[#2c2c2e] text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {transactions.length} transaction{transactions.length !== 1 ? 's' : ''} total
          </p>
        </div>
      )}
    </div>
  )
}
