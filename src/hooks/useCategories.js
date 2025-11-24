import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

/**
 * Custom hook for managing categories
 * Handles fetching, creating, updating, and deleting categories
 */
export function useCategories() {
  const { user } = useAuth()
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch categories on mount
  useEffect(() => {
    if (user) {
      fetchCategories()
    }
  }, [user])

  // Fetch all categories for current user
  const fetchCategories = async () => {
    try {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setCategories(data || [])
    } catch (err) {
      setError(err.message)
      console.error('Error fetching categories:', err)
    } finally {
      setLoading(false)
    }
  }

  // Create new category
  const createCategory = async (categoryData) => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .insert([
          {
            user_id: user.id,
            ...categoryData,
          },
        ])
        .select()
        .single()

      if (error) throw error

      // Add to local state
      setCategories([data, ...categories])
      return { data, error: null }
    } catch (err) {
      console.error('Error creating category:', err)
      return { data: null, error: err.message }
    }
  }

  // Update existing category
  const updateCategory = async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('categories')
        .update(updates)
        .eq('id', id)
        .select()
        .single()

      if (error) throw error

      // Update local state
      setCategories(categories.map((cat) => (cat.id === id ? data : cat)))
      return { data, error: null }
    } catch (err) {
      console.error('Error updating category:', err)
      return { data: null, error: err.message }
    }
  }

  // Delete category
  const deleteCategory = async (id) => {
    try {
      const { error } = await supabase.from('categories').delete().eq('id', id)

      if (error) throw error

      // Remove from local state
      setCategories(categories.filter((cat) => cat.id !== id))
      return { error: null }
    } catch (err) {
      console.error('Error deleting category:', err)
      return { error: err.message }
    }
  }

  return {
    categories,
    loading,
    error,
    fetchCategories,
    createCategory,
    updateCategory,
    deleteCategory,
  }
}
