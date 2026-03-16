import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

// Minimal placeholder store for now (keeps app running).
// We’ll re-add full register schema as we rebuild the Stitch screens.
export interface RegisterData {
  cellInfo: { quarterLabel: string; yearTheme: string; cellName: string }
}

const STORAGE_KEY = 'cellRegister.v1'

function loadInitial(): RegisterData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { cellInfo: { quarterLabel: 'Q4 2023', yearTheme: '', cellName: '' } }
    const parsed = JSON.parse(raw) as RegisterData
    const ci = parsed.cellInfo ?? { quarterLabel: '', yearTheme: '', cellName: '' }
    return {
      ...parsed,
      cellInfo: {
        quarterLabel: ci.quarterLabel || 'Q4 2023',
        yearTheme: ci.yearTheme || '',
        cellName: ci.cellName || '',
      },
    }
  } catch {
    return { cellInfo: { quarterLabel: 'Q4 2023', yearTheme: '', cellName: '' } }
  }
}

interface Store {
  data: RegisterData
  patch: (patch: Partial<RegisterData>) => void
}

const Ctx = createContext<Store | null>(null)

export function RegisterStoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<RegisterData>(loadInitial)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  }, [data])

  const store = useMemo<Store>(
    () => ({
      data,
      patch: (patch) => setData((d) => ({ ...d, ...patch })),
    }),
    [data],
  )

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>
}

export function useRegisterStore(): Store {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useRegisterStore must be used within RegisterStoreProvider')
  return ctx
}

