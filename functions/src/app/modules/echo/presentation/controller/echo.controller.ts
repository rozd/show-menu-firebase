import {Request, Response} from "express";

import * as version from "../../../../../version.json";
import {log} from "firebase-functions/logger";

export class EchoController {
  public async echo(req: Request, res: Response): Promise<void> {
    log("Echoing back the request body:", req.body);
    res.json(`${req.body}`);
  }

  public async hello(req: Request, res: Response): Promise<void> {
    log("Saying hello from Firebase!");
    res.json("Hello from Firebase!");
  }

  public async version(req: Request, res: Response): Promise<void> {
    log("Returning the version number:", `v${version.version}+${version.buildNumber}`);
    res.send(`v${version.version}+${version.buildNumber}, revision: ${process.env.K_REVISION || process.env.X_GOOGLE_FUNCTION_VERSION || "unknown"}`);
  }

  public async environment(req: Request, res: Response): Promise<void> {
    log("Returning the environment variables");
    res.json(process.env);
  }

}
