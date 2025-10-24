import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useQuery, useMutation } from '@apollo/client'
import { GET_CURRENT_USER } from '../graphql/queries'
import { LOGIN_MUTATION } from '../graphql/mutations'

interface User {
  id: string
  email: string
  role: string
  firstName?: string
  lastName?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const { data, loading: queryLoading } = useQuery(GET_CURRENT_USER, {
    skip: !localStorage.getItem('token'),
    onCompleted: (data) => {
      if (data?.currentUser) {
        setUser(data.currentUser)
      }
    },
    onError: () => {
      localStorage.removeItem('token')
      setUser(null)
    }
  })

  const [loginMutation] = useMutation(LOGIN_MUTATION)

  const login = async (email: string, password: string) => {
    try {
      const { data } = await loginMutation({
        variables: { email, password }
      })
      
      if (data?.login?.token) {
        localStorage.setItem('token', data.login.token)
        setUser(data.login.user)
      }
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  useEffect(() => {
    setLoading(queryLoading)
  }, [queryLoading])

  const value = {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
