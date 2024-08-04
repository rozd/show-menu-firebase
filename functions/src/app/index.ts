import * as express from "express";
import * as cors from "cors";
import * as parser from "body-parser";
import woops, {woopsExceptionHandler} from "woops";
import api from "./routes";
import requestId from "../lib/middleware/express-request-id";
import context from "../lib/middleware/express-context";

const app = express();

// Automatically allow cross-origin requests
app.use(cors({origin: true}));

// Error handling
app.use(woops());

// Body parser
app.use(parser.json());
app.use(parser.urlencoded({extended: true}));

// Request ID
app.use(requestId());
app.use(context());

// API
app.use("/api", api);

// Adds error handling with Woops
app.use(woopsExceptionHandler);

export default app;
