import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { MockedProvider } from '@apollo/client/testing'
import { BrowserRouter } from 'react-router-dom'
import Login from '../../pages/Login'
import { LOGIN_MUTATION } from '../../graphql/mutations'

const mockLoginMutation = {
  request: {
    query: LOGIN_MUTATION,
    variables: {
      email: 'test@example.com',
      password: 'password123'
    }
  },
  result: {
    data: {
      login: {
        token: 'mock-token',
        user: {
          id: '1',
          email: 'test@example.com',
          role: 'cashier',
          firstName: 'Test',
          lastName: 'User'
        }
      }
    }
  }
}

const renderLogin = (mocks = [mockLoginMutation]) => {
  return render(
    <MockedProvider mocks={mocks} addTypename={false}>
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    </MockedProvider>
  )
}

describe('Login Component', () => {
  it('renders login form', () => {
    renderLogin()
    
    expect(screen.getByText('Sign in to TradeCore')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email address')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument()
  })

  it('handles form submission', async () => {
    renderLogin()
    
    const emailInput = screen.getByPlaceholderText('Email address')
    const passwordInput = screen.getByPlaceholderText('Password')
    const submitButton = screen.getByRole('button', { name: 'Sign in' })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'password123' } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Signing in...')).toBeInTheDocument()
    })
  })

  it('shows error message on failed login', async () => {
    const errorMock = {
      request: {
        query: LOGIN_MUTATION,
        variables: {
          email: 'test@example.com',
          password: 'wrongpassword'
        }
      },
      error: new Error('Invalid credentials')
    }

    renderLogin([errorMock])
    
    const emailInput = screen.getByPlaceholderText('Email address')
    const passwordInput = screen.getByPlaceholderText('Password')
    const submitButton = screen.getByRole('button', { name: 'Sign in' })

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } })
    fireEvent.change(passwordInput, { target: { value: 'wrongpassword' } })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText('Invalid email or password')).toBeInTheDocument()
    })
  })
})
