import { useState } from 'react'
import { useCategories } from '../hooks/useCategories'
import { useTransactions } from '../hooks/useTransactions'
import { PlusIcon } from '@heroicons/react/24/outline'

export default function TransactionForm() {
  const { categories } = useCategories()
  const { createTransaction } = useTransactions()
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    category_id: '',
    transaction_date: new Date().toISOString().split('T')[0],
    type: 'expense',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Validation
    if (!formData.amount || !formData.category_id) {
      alert('Please fill in all required fields')
      setLoading(false)
      return
    }

    const { error } = await createTransaction({
      ...formData,
      amount: parseFloat(formData.amount),
    })

    if (!error) {
      // Reset form
      setFormData({
        amount: '',
        description: '',
        category_id: '',
        transaction_date: new Date().toISOString().split('T')[0],
        type: 'expense',
      })
      setShowForm(false)
    } else {
      alert('Error creating transaction: ' + error)
    }

    setLoading(false)
  }

  // Filter categories by type
  const availableCategories = categories.filter((cat) => cat.type === formData.type)

  return (
    <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Add Transaction
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Record your income or expenses
          </p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 dark:bg-[#0a84ff] text-white rounded-xl hover:bg-blue-600 dark:hover:bg-[#0066cc] transition-colors text-sm font-medium"
        >
          <PlusIcon className="w-4 h-4" />
          {showForm ? 'Cancel' : 'New'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Type Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, type: 'income', category_id: '' })
                }
                className={`px-4 py-3 rounded-xl font-medium transition-all ${
                  formData.type === 'income'
                    ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                    : 'bg-gray-100 dark:bg-[#2c2c2e] text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#3c3c3e]'
                }`}
              >
                Income
              </button>
              <button
                type="button"
                onClick={() =>
                  setFormData({ ...formData, type: 'expense', category_id: '' })
                }
                className={`px-4 py-3 rounded-xl font-medium transition-all ${
                  formData.type === 'expense'
                    ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                    : 'bg-gray-100 dark:bg-[#2c2c2e] text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-[#3c3c3e]'
                }`}
              >
                Expense
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Amount */}
            <div>
              <label
                htmlFor="amount"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Amount *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
                  $
                </span>
                <input
                  id="amount"
                  type="number"
                  step="0.01"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  className="w-full pl-8 pr-4 py-3 bg-gray-50 dark:bg-[#2c2c2e] border border-gray-200 dark:border-[#3c3c3e] rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500
                    focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#0a84ff] focus:border-transparent transition-all"
                  placeholder="0.00"
                  required
                />
              </div>
            </div>

            {/* Category */}
            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
              >
                Category *
              </label>
              <select
                id="category"
                value={formData.category_id}
                onChange={(e) =>
                  setFormData({ ...formData, category_id: e.target.value })
                }
                className="w-full px-4 py-3 bg-gray-50 dark:bg-[#2c2c2e] border border-gray-200 dark:border-[#3c3c3e] rounded-xl text-gray-900 dark:text-white
                  focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#0a84ff] focus:border-transparent transition-all"
                required
              >
                <option value="">Select a category</option>
                {availableCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.icon} {category.name}
                  </option>
                ))}
              </select>
              {availableCategories.length === 0 && (
                <p className="text-sm text-amber-600 dark:text-amber-400 mt-2">
                  No {formData.type} categories. Create one in the Categories tab!
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Description
            </label>
            <input
              id="description"
              type="text"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-50 dark:bg-[#2c2c2e] border border-gray-200 dark:border-[#3c3c3e] rounded-xl text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500
                focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#0a84ff] focus:border-transparent transition-all"
              placeholder="Optional note about this transaction"
            />
          </div>

          {/* Date */}
          <div>
            <label
              htmlFor="date"
              className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
            >
              Date *
            </label>
            <input
              id="date"
              type="date"
              value={formData.transaction_date}
              onChange={(e) =>
                setFormData({ ...formData, transaction_date: e.target.value })
              }
              className="w-full px-4 py-3 bg-gray-50 dark:bg-[#2c2c2e] border border-gray-200 dark:border-[#3c3c3e] rounded-xl text-gray-900 dark:text-white
                focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#0a84ff] focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-blue-500 dark:bg-[#0a84ff] text-white rounded-xl hover:bg-blue-600 dark:hover:bg-[#0066cc] font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/30"
          >
            {loading ? 'Adding...' : 'Add Transaction'}
          </button>
        </form>
      )}
    </div>
  )
}
