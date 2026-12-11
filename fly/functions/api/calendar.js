import { pagesHandler, calendar } from '../../lib/server.mjs';

export const onRequestGet = pagesHandler(calendar);
