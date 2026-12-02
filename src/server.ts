import app from "./app";
import { init } from "./config/db";
import config from "./config/env";

const main = async () => {
  try {
    await init();
    app.listen(config.port, () => {
      console.log(`Server listening on port ${config.port}`);
    });

  } catch (error) {
    console.error("Application startup failed:", error);
    process.exit(1);
  }
};
main();
