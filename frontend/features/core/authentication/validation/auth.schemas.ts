import { z } from 'zod'

const emailSchema = z.email({ error: 'Enter a valid email address.' })
const passwordSchema = z.string().min(8, 'Password must be at least 8 characters.')

export const signInSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
})

export const signUpSchema = signInSchema.extend({
  displayName: z.string().trim().min(1, 'Enter your full name.').max(160, 'Name must be 160 characters or fewer.'),
  mobile: z.string().trim().min(7, 'Enter a valid mobile number.').max(32, 'Mobile number must be 32 characters or fewer.'),
})

export const profileSchema = z.object({
  displayName: z.string().trim().max(160, 'Name must be 160 characters or fewer.'),
  avatarPath: z.string().trim().max(2000, 'Avatar path must be 2000 characters or fewer.'),
})

export type SignInValues = z.infer<typeof signInSchema>
export type SignUpValues = z.infer<typeof signUpSchema>
