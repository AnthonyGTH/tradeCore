import React from 'react'
import { renderHook, act } from '@testing-library/react'
import { MockedProvider } from '@apollo/client/testing'
import { AuthProvider } from '../../contexts/AuthContext'
import { useAuth } from '../../contexts/AuthContext'
import { GET_CURRENT_USER } from '../../graphql/queries'

const mockCurrentUser = {
  request: {
    query: GET_CURRENT_USER
  },
  result: {
    data: {
      currentUser: {
        id: '1',
        email: 'test@example.com',
        role: 'cashier',
        firstName: 'Test',
        lastName: 'User'
      }
    }
  }
}

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <MockedProvider mocks={[mockCurrentUser]} addTypename={false}>
    <AuthProvider>
      {children}
    </AuthProvider>
  </MockedProvider>
)

describe('useAuth Hook', () => {
  it('provides authentication context', () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    expect(result.current).toHaveProperty('user')
    expect(result.current).toHaveProperty('loading')
    expect(result.current).toHaveProperty('login')
    expect(result.current).toHaveProperty('logout')
    expect(result.current).toHaveProperty('isAuthenticated')
  })

  it('handles login function', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    expect(typeof result.current.login).toBe('function')
    expect(typeof result.current.logout).toBe('function')
  })

  it('provides authentication state', () => {
    const { result } = renderHook(() => useAuth(), { wrapper })

    expect(result.current.isAuthenticated).toBe(false)
    expect(result.current.loading).toBe(true)
  })
})
