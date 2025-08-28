import type { FastifyInstance } from 'fastify'

export async function authRoutes(fastify: FastifyInstance): Promise<void> {
  fastify.post('/signup', async () => {
    return { message: 'Signup route not implemented' }
  })

  fastify.post('/signin', async () => {
    return { message: 'Signin route not implemented' }
  })

  fastify.post('/logout', async () => {
    return { message: 'Logout route not implemented' }
  })
}
