import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

async function main() {
  try {
    const app = await NestFactory.create(AppModule);
    await app.listen(process.env.PORT as string);
  } catch (err) {
    console.log(err);
  }
}

main();
