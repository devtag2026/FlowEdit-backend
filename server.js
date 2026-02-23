import app from "./app.js";
import { env } from "./src/config/index.js";
import StartupService from "./src/services/startup.service.js";

await StartupService.initialize(app, env);