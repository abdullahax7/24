import { getCurrentUser } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default async function Home() {
  const user = await getCurrentUser()
  
  if (user) {
    redirect(user.role === 'ADMIN' ? '/admin' : '/worker')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Stock Management System
          </h1>
          <h2 className="text-2xl text-gray-600 mb-6">
            Bismillah Mobile Phone & Repairing Center
          </h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-8">
            A comprehensive inventory management solution for mobile phone repair centers. 
            Track stock items, manage phone models and parts, handle compatibility matrices, 
            and maintain cost controls with role-based access.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8 max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Admin Features</CardTitle>
              <CardDescription>Full system control</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-left space-y-2 text-gray-600">
                <li>• Complete CRUD operations</li>
                <li>• Cost and pricing management</li>
                <li>• User role assignment</li>
                <li>• Compatibility matrix setup</li>
                <li>• Inventory adjustments</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Worker Features</CardTitle>
              <CardDescription>Essential operational views</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-left space-y-2 text-gray-600">
                <li>• Stock level monitoring</li>
                <li>• Current pricing information</li>
                <li>• Model specifications</li>
                <li>• Part compatibility</li>
                <li>• Sales price guidance</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="space-x-4">
          <Button asChild size="lg">
            <Link href="/sign-in">Sign In</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/sign-up">Create Account</Link>
          </Button>
        </div>

        <div className="mt-12 text-sm text-gray-500">
          <p>Powered by Next.js, Prisma, PostgreSQL, Elasticsearch & Clerk Auth</p>
        </div>
      </div>
    </div>
  )
}
