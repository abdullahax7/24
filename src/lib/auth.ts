import { auth } from '@clerk/nextjs/server'
import { clerkClient } from '@clerk/nextjs/server'
import { db } from './db'
import { Role } from '@prisma/client'

export async function getCurrentUser() {
  try {
    const { userId } = await auth()
    
    if (!userId) {
      return null
    }

    // First check if user exists in our database
    let dbUser = await db.user.findUnique({
      where: { clerkId: userId }
    })

    // If user exists in our database, return it
    if (dbUser) {
      return dbUser
    }

    // Only call Clerk API if user doesn't exist in our database
    const client = await clerkClient()
    const clerkUser = await client.users.getUser(userId)
    
    if (clerkUser.emailAddresses[0]?.emailAddress) {
      dbUser = await db.user.create({
        data: {
          clerkId: userId,
          email: clerkUser.emailAddresses[0].emailAddress,
          name: `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || null,
          role: Role.WORKER
        }
      })
    }

    return dbUser
  } catch (error) {
    console.error('Error in getCurrentUser:', error)
    return null
  }
}

export async function requireAuth() {
  const user = await getCurrentUser()
  
  if (!user) {
    throw new Error('Authentication required')
  }

  return user
}

export async function requireAdmin() {
  const user = await requireAuth()
  
  if (user.role !== Role.ADMIN) {
    throw new Error('Admin access required')
  }

  return user
}

export async function requireWorkerOrAdmin() {
  const user = await requireAuth()
  
  if (![Role.ADMIN, Role.WORKER].includes(user.role)) {
    throw new Error('Worker or admin access required')
  }

  return user
}