'use server';

import * as z from 'zod';

const signUpSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  password: z.string(),
});

type SignUpInput = z.infer<typeof signUpSchema>;

export async function signUpAction(input: SignUpInput): Promise<{ error?: string, success?: boolean }> {
  const result = signUpSchema.safeParse(input);
  if (!result.success) {
    return { error: 'Invalid input.' };
  }

  // In a real application, you would handle user creation here,
  // e.g., by calling Firebase Authentication or your own backend API.
  // For this prototype, we'll just simulate a successful sign-up.
  console.log('New user signed up:', result.data.name, result.data.email);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  if (result.data.email.includes('fail')) {
      return { error: "This email address is already in use."}
  }

  return { success: true };
}
