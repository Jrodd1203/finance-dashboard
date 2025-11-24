import { useState } from 'react'
import { useCategories } from '../hooks/useCategories'
import { PlusIcon, TrashIcon } from '@heroicons/react/24/outline'

export default function Categories() {
  const { categories, loading, createCategory, deleteCategory } = useCategories()
  const [showForm, setShowForm] = useState(false)
  const [formLoading, setFormLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    type: 'expense',
    color: '#6366f1',
    icon: '💰',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormLoading(true)

    const { error } = await createCategory(formData)

    if (!error) {
      // Reset form
      setFormData({
        name: '',
        type: 'expense',
        color: '#6366f1',
        icon: '💰',
      })
      setShowForm(false)
    }

    setFormLoading(false)
  }

  const handleDelete = async (id) => {
    if (confirm('Delete this category? Transactions using it will remain but show as "Unknown".')) {
      await deleteCategory(id)
    }
  }

  // Group categories by type
  const incomeCategories = categories.filter((cat) => cat.type === 'income')
  const expenseCategories = categories.filter((cat) => cat.type === 'expense')

  if (loading) {
    return (
      <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Categories
        </h2>
        <div className="flex items-center justify-center h-64 text-gray-500 dark:text-gray-400">
          Loading...
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#2c2c2e] rounded-2xl p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Categories
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Organize your transactions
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

      {/* Add Category Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 dark:bg-[#2c2c2e] rounded-xl space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#3c3c3e] rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#0a84ff]"
                placeholder="e.g., Groceries"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#3c3c3e] rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#0a84ff]"
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Icon
              </label>
              <input
                type="text"
                value={formData.icon}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                className="w-full px-3 py-2 bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#3c3c3e] rounded-lg text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-[#0a84ff]"
                maxLength={2}
                placeholder="🛒"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Color
              </label>
              <input
                type="color"
                value={formData.color}
                onChange={(e) => setFormData({ ...formData, color: e.target.value })}
                className="w-full h-10 px-2 bg-white dark:bg-[#1c1c1e] border border-gray-200 dark:border-[#3c3c3e] rounded-lg"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={formLoading}
            className="w-full px-4 py-2 bg-blue-500 dark:bg-[#0a84ff] text-white rounded-lg hover:bg-blue-600 dark:hover:bg-[#0066cc] transition-colors text-sm font-medium disabled:opacity-50"
          >
            {formLoading ? 'Creating...' : 'Create Category'}
          </button>
        </form>
      )}

      {/* Categories Display */}
      {categories.length === 0 ? (
        <div className="flex items-center justify-center h-48 text-gray-500 dark:text-gray-400">
          No categories yet. Create your first one!
        </div>
      ) : (
        <div className="space-y-6">
          {/* Income Categories */}
          {incomeCategories.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                Income
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {incomeCategories.map((category) => (
                  <div
                    key={category.id}
                    className="group relative flex items-center gap-3 p-3 bg-gray-50 dark:bg-[#2c2c2e] rounded-xl hover:bg-gray-100 dark:hover:bg-[#3c3c3e] transition-colors"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: category.color + '20' }}
                    >
                      <span className="text-xl">{category.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {category.name}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(category.id)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                    >
                      <TrashIcon className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Expense Categories */}
          {expenseCategories.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                Expenses
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {expenseCategories.map((category) => (
                  <div
                    key={category.id}
                    className="group relative flex items-center gap-3 p-3 bg-gray-50 dark:bg-[#2c2c2e] rounded-xl hover:bg-gray-100 dark:hover:bg-[#3c3c3e] transition-colors"
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: category.color + '20' }}
                    >
                      <span className="text-xl">{category.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {category.name}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDelete(category.id)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-50 dark:hover:bg-red-500/10 transition-all"
                    >
                      <TrashIcon className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
