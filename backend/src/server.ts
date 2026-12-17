import app from "./app";
import { env } from "./config/env.config";

app.listen(env.PORT, () => {
  console.log(`Server is running on port:${env.PORT}`);
  console.log(`API docs available at http://localhost:${env.PORT}/api-docs`);
});
