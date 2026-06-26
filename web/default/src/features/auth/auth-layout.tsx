/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { useSystemConfig } from '@/hooks/use-system-config'
import { Skeleton } from '@/components/ui/skeleton'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='bg-background relative grid min-h-svh max-w-none overflow-hidden'>
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 -z-10 [background:linear-gradient(135deg,color-mix(in_oklch,var(--background)_94%,var(--primary))_0%,var(--background)_45%,color-mix(in_oklch,var(--background)_88%,var(--accent))_100%)]'
      />
      <Link
        to='/'
        className='bg-card/80 text-foreground ring-border/70 absolute top-4 left-4 z-10 flex items-center gap-2 rounded-full px-3 py-2 shadow-[var(--shadow-card)] ring-1 backdrop-blur-xl transition-opacity hover:opacity-90 sm:top-8 sm:left-8'
      >
        <div className='relative h-8 w-8'>
          {loading ? (
            <Skeleton className='absolute inset-0 rounded-full' />
          ) : (
            <img
              src={logo}
              alt={t('Logo')}
              className='h-8 w-8 rounded-full object-cover'
            />
          )}
        </div>
        {loading ? (
          <Skeleton className='h-6 w-24' />
        ) : (
          <h1 className='text-xl font-medium'>{systemName}</h1>
        )}
      </Link>
      <div className='container flex min-h-svh items-center justify-center pt-20 sm:pt-0'>
        <div className='bg-card/90 ring-border/80 mx-auto flex w-full flex-col justify-center space-y-2 rounded-xl px-5 py-7 shadow-[var(--shadow-popover)] ring-1 backdrop-blur-xl sm:w-[480px] sm:p-8'>
          {children}
        </div>
      </div>
    </div>
  )
}
