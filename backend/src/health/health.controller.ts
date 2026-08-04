import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { PrismaService } from '../shared/infrastructure/prisma/prisma.service';
import { RedisService } from '../shared/infrastructure/redis/redis.service';

@ApiTags('health')
@Controller('health')
export class HealthController {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
  ) {}

  @Get()
  async check() {
    const [postgres, redis] = await Promise.all([
      this.prisma
        .$queryRaw`SELECT 1`.then(() => 'up')
        .catch(() => 'down'),
      this.redis
        .ping()
        .then((ok) => (ok ? 'up' : 'down'))
        .catch(() => 'down'),
    ]);

    return {
      status: postgres === 'up' && redis === 'up' ? 'ok' : 'degraded',
      dependencies: { postgres, redis },
      timestamp: new Date().toISOString(),
    };
  }
}
