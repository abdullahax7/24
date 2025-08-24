import { UserButton } from '@clerk/nextjs'
import { getCurrentUser } from '@/lib/auth'
import Link from 'next/link'
import { Badge } from '@/components/ui/badge'
import { redirect } from 'next/navigation'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()
  
  if (!user) {
    redirect('/sign-in')
  }

  const isAdmin = user.role === 'ADMIN'

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link href={isAdmin ? '/admin' : '/worker'} className="flex items-center">
                <h1 className="text-xl font-semibold text-gray-900">
                  Stock Management
                </h1>
              </Link>
              <div className="ml-4">
                <Badge variant={isAdmin ? 'default' : 'secondary'}>
                  {user.role}
                </Badge>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {isAdmin && (
                <div className="flex space-x-4">
                  <Link
                    href="/admin"
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/admin/categories"
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                  >
                    Categories
                  </Link>
                  <Link
                    href="/admin/phone-models"
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                  >
                    Phone Models
                  </Link>
                  <Link
                    href="/admin/parts"
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                  >
                    Parts
                  </Link>
                  <Link
                    href="/admin/stock"
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                  >
                    Stock
                  </Link>
                </div>
              )}
              
              {!isAdmin && (
                <div className="flex space-x-4">
                  <Link
                    href="/worker"
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/worker/stock"
                    className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                  >
                    Stock View
                  </Link>
                </div>
              )}

              <UserButton />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}