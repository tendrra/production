'use server'

import { auth } from '@/lib/auth'; // Assuming you have an auth function to get the session
import { prisma } from 'primsa'; // Assuming prisma client is at @/lib/db

export async function saveAccessToken(
  service: string,
  accessToken: string,
  refreshToken?: string,
  expiresAt?: Date
) {
  const session = await auth()
  if (!session?.user?.id) {
    return { error: 'Unauthorized' }
  }

  try {
    const integration = await prisma.integration.upsert({
      where: {
        userId_service: {
          userId: session.user.id,
          service,
        },
      },
      update: {
        accessToken,
        refreshToken,
        expiresAt,
      },
      create: {
        userId: session.user.id,
        service,
        accessToken,
        refreshToken,
        expiresAt,
      },
    })
    return { success: true, integration }
  } catch (error) {
    console.error('Failed to save access token:', error)
    return { error: 'Failed to save access token' }
  }
}

export async function getAccessToken(service: string) {
  const session = await auth()
  if (!session?.user?.id) {
    return { error: 'Unauthorized' }
  }

  try {
    const integration = await prisma.integration.findUnique({
      where: {
        userId_service: {
          userId: session.user.id,
          service,
        },
      },
    })
    return { success: true, accessToken: integration?.accessToken }
  } catch (error) {
    console.error('Failed to get access token:', error)
    return { error: 'Failed to get access token' }
  }
}

export async function deleteAccessToken(service: string) {
  const session = await auth()
  if (!session?.user?.id) {
    return { error: 'Unauthorized' }
  }

  try {
    await prisma.integration.delete({
      where: {
        userId_service: {
          userId: session.user.id,
          service,
        },
      },
    })
    return { success: true }
  } catch (error) {
    console.error('Failed to delete access token:', error)
    return { error: 'Failed to delete access token' }
  }
}
