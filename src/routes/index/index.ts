import type { FastifyInstance } from 'fastify'

export async function indexRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/', async () => {
    return {
      message: 'Welcome to Starter API',
      version: '0.1.0',
    }
  })
}
