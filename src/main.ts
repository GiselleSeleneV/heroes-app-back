import { createApp } from './create-app';

async function bootstrap() {
  const expressApp = await createApp();
  const port = process.env.PORT ?? 3000;

  expressApp.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}
void bootstrap();
