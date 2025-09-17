
'use server'

import { redirect } from "next/navigation"
import { z } from "zod"

// Validation schemas
const signUpSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
})

const signInSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
})

// Sign up with email and password (client-side action)
export async function signUpWithCredentials(formData: FormData) {
    try {
        const rawData = {
            name: formData.get("name") as string,
            email: formData.get("email") as string,
            password: formData.get("password") as string,
        }

        const validatedData = signUpSchema.parse(rawData)

        // Return validated data for client-side Firebase auth
        return {
            success: true,
            data: validatedData
        }
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { error: error.issues[0].message }
        }
        return { error: "Invalid form data" }
    }
}

// Sign in with email and password (client-side action)
export async function signInWithCredentials(formData: FormData) {
    try {
        const rawData = {
            email: formData.get("email") as string,
            password: formData.get("password") as string,
        }

        const validatedData = signInSchema.parse(rawData)

        // Return validated data for client-side Firebase auth
        return {
            success: true,
            data: validatedData
        }
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { error: error.issues[0].message }
        }
        return { error: "Invalid form data" }
    }
}

// Redirect to dashboard (server action)
export async function redirectToDashboard() {
    redirect('/dashboard')
}

// Redirect to login (server action)
export async function redirectToLogin() {
    redirect('/login')
}
