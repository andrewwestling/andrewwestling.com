# resume

This is where my resume comes from.

It uses the [JSON Resume](https://jsonresume.org/) standard.

I build it with [resumed](https://github.com/rbardini/resumed) and my custom [jsonresume-theme-andrewwestling](./jsonresume-theme-andrewwestling).

## Node version

The PDF step uses Puppeteer 25, which needs **Node.js 22.12 or newer** (tested on Node 26.7.0). Puppeteer 22 and older fail on Node 26 when they pull in an old `yargs` that Node can't `require()`.
