import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useQuery } from '@apollo/client'
import { GET_FEATURE_FLAGS } from '../graphql/queries'

interface FeatureFlagContextType {
  flags: string[]
  isEnabled: (flag: string) => boolean
  loading: boolean
}

const FeatureFlagContext = createContext<FeatureFlagContextType | undefined>(undefined)

interface FeatureFlagProviderProps {
  children: ReactNode
}

export const FeatureFlagProvider: React.FC<FeatureFlagProviderProps> = ({ children }) => {
  const [flags, setFlags] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  const { data, loading: queryLoading } = useQuery(GET_FEATURE_FLAGS, {
    onCompleted: (data) => {
      if (data?.featureFlags) {
        setFlags(data.featureFlags)
      }
    },
    onError: (error) => {
      console.error('Feature flags error:', error)
      setFlags([])
    }
  })

  useEffect(() => {
    setLoading(queryLoading)
  }, [queryLoading])

  const isEnabled = (flag: string) => {
    return flags.includes(flag)
  }

  const value = {
    flags,
    isEnabled,
    loading
  }

  return (
    <FeatureFlagContext.Provider value={value}>
      {children}
    </FeatureFlagContext.Provider>
  )
}

export const useFeatureFlag = () => {
  const context = useContext(FeatureFlagContext)
  if (context === undefined) {
    throw new Error('useFeatureFlag must be used within a FeatureFlagProvider')
  }
  return context
}
