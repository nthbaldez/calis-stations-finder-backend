import 'dotenv/config'
import z from 'zod'

const envSchema = z.object({
	API_PORT: z.coerce.number().optional().default(3333),
	DATABASE_URL: z
		.string()
		.min(1, { message: 'URL do banco de dados é obrigatória' }),
	JWT_SECRET: z
		.string()
		.min(1, { message: 'Chave secreta do JWT é obrigatória' }),
})

const parsedEnv = envSchema.safeParse(process.env)

if (!parsedEnv.success) {
	throw new Error('Environment variables')
}

export const env = parsedEnv.data
