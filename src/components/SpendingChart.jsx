import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { useTransactions } from '../hooks/useTransactions'

// Muted, Apple-inspired color palette
const COLORS = ['#60a5fa', '#34d399', '#f472b6', '#fbbf24', '#a78bfa', '#fb923c', '#06b6d4', '#ef4444']

export default function SpendingChart() {
  const { transactions, loading } = useTransactions()

  // Calculate spending by category
  const getChartData = () => {
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    // Filter for current month expenses only
    const expenseTransactions = transactions.filter((txn) => {
      const txnDate = new Date(txn.transaction_date)
      return (
        txn.type === 'expense' &&
        txnDate.getMonth() === currentMonth &&
        txnDate.getFullYear() === currentYear
      )
    })

    // Group by category and sum amounts
    const categoryTotals = {}
    expenseTransactions.forEach((txn) => {
      const categoryName = txn.categories?.name || 'Uncategorized'

      if (!categoryTotals[categoryName]) {
        categoryTotals[categoryName] = {
          name: categoryName,
          value: 0,
        }
      }
      categoryTotals[categoryName].value += parseFloat(txn.amount)
    })

    // Convert to array and add colors
    return Object.values(categoryTotals).map((item, index) => ({
      ...item,
      color: COLORS[index % COLORS.length],
    }))
  }

  const data = getChartData()

  if (loading) {
    return (
      <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Spending by Category
        </h2>
        <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
          Loading...
        </div>
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Spending by Category
        </h2>
        <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
          No expenses this month
        </div>
      </div>
    )
  }

  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value)

  const total = data.reduce((sum, item) => sum + item.value, 0)

  return (
    <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
      <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
        Spending by Category
      </h2>

      {/* Chart */}
      <div className="mb-6">
        <ResponsiveContainer width="100%" height={240}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-white dark:bg-[#2c2c2e] border border-gray-200 dark:border-[#3c3c3e] rounded-lg px-3 py-2 shadow-lg">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {payload[0].name}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {formatCurrency(payload[0].value)}
                      </p>
                    </div>
                  )
                }
                return null
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Category List */}
      <div className="space-y-3">
        {data
          .sort((a, b) => b.value - a.value)
          .map((category, index) => {
            const percentage = ((category.value / total) * 100).toFixed(1)
            return (
              <div key={category.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-1">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                    {category.name}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {percentage}%
                  </span>
                </div>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(category.value)}
                </span>
              </div>
            )
          })}
      </div>
    </div>
  )
}
