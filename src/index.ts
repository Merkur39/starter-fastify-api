import { config } from '@/config'
import { authRoutes } from '@/routes/auth'
import { indexRoutes } from '@/routes/index'
import { statusRoutes } from '@/routes/status'
import type { ServerConfig } from '@/types'
import Fastify, { FastifyInstance } from 'fastify'

class FastifyAPIStarter {
  private config: ServerConfig
  private fastify: FastifyInstance

  constructor(config: ServerConfig) {
    this.config = config
    this.fastify = Fastify({ logger: true })
    this.setupRoutes()
  }

  private setupRoutes(): void {
    this.fastify.register(indexRoutes, { prefix: '/api' })
    this.fastify.register(statusRoutes, { prefix: '/api/status' })
    this.fastify.register(authRoutes, { prefix: '/api/auth' })
  }

  public async start(): Promise<void> {
    try {
      await this.fastify.listen({
        port: this.config.port,
        host: this.config.host,
      })
      this.fastify.log.info(
        `🚀 Starter API server running at http://${this.config.host}:${this.config.port}`
      )
    } catch (error) {
      this.fastify.log.error(error)
      process.exit(1)
    }
  }

  public async stop(): Promise<void> {
    await this.fastify.close()
  }
}

const api = new FastifyAPIStarter(config)
api.start()

process.on('SIGINT', async () => {
  await api.stop()
  process.exit(0)
})
