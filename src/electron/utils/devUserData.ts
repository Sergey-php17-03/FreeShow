// Fork: when started from source (npm start), keep settings and data apart
// from the installed FreeShow, so testing never touches the working setup.
// Must be imported first in index.ts, before any store is created.
import { app } from "electron"

export const isDevInstance = !app.isPackaged
if (isDevInstance) app.setPath("userData", app.getPath("userData") + "-dev")
