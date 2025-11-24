import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'

/**
 * Custom hook for managing transactions
 * Handles fetching, creating, updating, and deleting transactions
 */
export function useTransactions() {
  const { user } = useAuth()
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch transactions on mount
  useEffect(() => {
    if (user) {
      fetchTransactions()
    }
  }, [user])

  // Fetch all transactions for current user with category info
  const fetchTransactions = async () => {
    try {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('transactions')
        .select(`
          *,
          categories (
            id,
            name,
            type,
            color,
            icon
          )
        `)
        .order('transaction_date', { ascending: false })

      if (error) throw error

      setTransactions(data || [])
    } catch (err) {
      setError(err.message)
      console.error('Error fetching transactions:', err)
    } finally {
      setLoading(false)
    }
  }

  // Create new transaction
  const createTransaction = async (transactionData) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .insert([
          {
            user_id: user.id,
            ...transactionData,
          },
        ])
        .select(`
          *,
          categories (
            id,
            name,
            type,
            color,
            icon
          )
        `)
        .single()

      if (error) throw error

      // Add to local state
      setTransactions([data, ...transactions])
      return { data, error: null }
    } catch (err) {
      console.error('Error creating transaction:', err)
      return { data: null, error: err.message }
    }
  }

  // Update existing transaction
  const updateTransaction = async (id, updates) => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .update(updates)
        .eq('id', id)
        .select(`
          *,
          categories (
            id,
            name,
            type,
            color,
            icon
          )
        `)
        .single()

      if (error) throw error

      // Update local state
      setTransactions(
        transactions.map((txn) => (txn.id === id ? data : txn))
      )
      return { data, error: null }
    } catch (err) {
      console.error('Error updating transaction:', err)
      return { data: null, error: err.message }
    }
  }

  // Delete transaction
  const deleteTransaction = async (id) => {
    try {
      const { error } = await supabase
        .from('transactions')
        .delete()
        .eq('id', id)

      if (error) throw error

      // Remove from local state
      setTransactions(transactions.filter((txn) => txn.id !== id))
      return { error: null }
    } catch (err) {
      console.error('Error deleting transaction:', err)
      return { error: err.message }
    }
  }

  return {
    transactions,
    loading,
    error,
    fetchTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
  }
}
