import { pagesHandler, tickets } from '../../lib/server.mjs';

export const onRequestGet = pagesHandler(tickets);
