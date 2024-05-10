import * as express from "express";
import * as cors from "cors";
import * as parser from "body-parser";
import woops, {woopsExceptionHandler} from "woops";

import * as v1 from "../api/v1";

const app = express();

// Automatically allow cross-origin requests
app.use(cors({origin: true}));

// Error handling
app.use(woops());

// Body parser
app.use(parser.json());
app.use(parser.urlencoded({extended: true}));

app.use("/api/v1", v1);

// Adds error handling with Woops
app.use(woopsExceptionHandler);

export default app;
