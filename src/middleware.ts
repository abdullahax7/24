import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isPublicRoute = createRouteMatcher(['/', '/sign-in(.*)', '/sign-up(.*)'])
const isAdminRoute = createRouteMatcher(['/admin(.*)'])
const isWorkerRoute = createRouteMatcher(['/worker(.*)'])

export default clerkMiddleware(async (auth, req) => {
  if (!isPublicRoute(req)) {
    await auth.protect()
    
    const { userId, sessionClaims } = await auth()
    
    if (!userId) {
      throw new Error('User not authenticated')
    }

    const role = sessionClaims?.metadata?.role as string

    if (isAdminRoute(req) && role !== 'admin') {
      throw new Error('Access denied: Admin role required')
    }

    if (isWorkerRoute(req) && !['admin', 'worker'].includes(role)) {
      throw new Error('Access denied: Worker or Admin role required')
    }
  }
})

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}