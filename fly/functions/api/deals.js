import { pagesHandler, deals } from '../../lib/server.mjs';

export const onRequestGet = pagesHandler(deals);
