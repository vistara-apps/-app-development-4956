import React, { createContext, useContext, useReducer, useEffect } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user_1',
    email: 'designer@company.com',
    role: 'designer',
    organizationId: 'org_1'
  },
  organization: {
    organizationId: 'org_1',
    name: 'Design Studio',
    subscriptionTier: 'pro'
  },
  projects: [
    {
      projectId: 'proj_1',
      name: 'Banking App Redesign',
      description: 'Modern mobile banking interface with enhanced UX',
      createdAt: '2024-01-15',
      updatedAt: '2024-01-20',
      designs: [
        {
          designId: 'design_1',
          projectId: 'proj_1',
          name: 'Login Screen',
          version: '1.2',
          designFileUrl: '/designs/login.fig',
          auditResults: {
            score: 85,
            issues: 3,
            suggestions: ['Improve button contrast', 'Add focus indicators']
          },
          codeExport: 'react-native'
        }
      ]
    },
    {
      projectId: 'proj_2',
      name: 'E-commerce Dashboard',
      description: 'Admin dashboard for e-commerce platform',
      createdAt: '2024-01-10',
      updatedAt: '2024-01-18',
      designs: []
    }
  ],
  marketplaceItems: [
    {
      itemId: 'item_1',
      name: 'Payment Form Components',
      description: 'Complete set of payment UI components',
      type: 'component',
      price: '$29',
      creatorId: 'user_2',
      category: 'fintech'
    },
    {
      itemId: 'item_2',
      name: 'E-commerce Template',
      description: 'Full mobile e-commerce app template',
      type: 'template',
      price: '$99',
      creatorId: 'user_3',
      category: 'ecommerce'
    }
  ],
  sidebarCollapsed: false,
  activeProject: null,
  aiAnalysisResults: null,
  arPreviewActive: false
}

function appReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed }
    case 'SET_ACTIVE_PROJECT':
      return { ...state, activeProject: action.payload }
    case 'ADD_PROJECT':
      return { 
        ...state, 
        projects: [...state.projects, action.payload] 
      }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        projects: state.projects.map(p => 
          p.projectId === action.payload.projectId ? action.payload : p
        )
      }
    case 'SET_AI_ANALYSIS':
      return { ...state, aiAnalysisResults: action.payload }
    case 'TOGGLE_AR_PREVIEW':
      return { ...state, arPreviewActive: !state.arPreviewActive }
    case 'ADD_DESIGN':
      return {
        ...state,
        projects: state.projects.map(p => 
          p.projectId === action.payload.projectId 
            ? { ...p, designs: [...p.designs, action.payload.design] }
            : p
        )
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    // Set first project as active on load
    if (state.projects.length > 0 && !state.activeProject) {
      dispatch({ type: 'SET_ACTIVE_PROJECT', payload: state.projects[0] })
    }
  }, [state.projects, state.activeProject])

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}