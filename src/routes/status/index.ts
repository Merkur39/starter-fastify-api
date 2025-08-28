import type { FastifyInstance } from 'fastify'

export async function statusRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.get('/', async () => {
    return {
      api: 'Starter API',
      status: 'operational',
      uptime: process.uptime(),
    }
  })
}
