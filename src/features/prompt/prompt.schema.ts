import { z } from 'zod'

export const schema = z.object({
  question: z.string().trim()
    .min(1, 'Please enter a question'),
})

export type FormValues = z.infer<typeof schema>
