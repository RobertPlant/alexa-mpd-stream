# AGENTS.md

## Code style

`lambda/index.js` is plain CommonJS, Alexa-hosted skills run it as it is with
no build step. Run `node --test test/` before committing.

- Braces on every `if`, the body on its own line, one-line guards included.
  A `switch` case body goes in its own braces on its own lines.
- Share a helper at the third copy, not the second. A helper that is only a
  template string isn't worth it, write the string out.
- New helpers are arrow consts. An existing `function` (`getIntentName`)
  stays until you're changing it anyway.
- Export only `handler`, and drop a dependency nothing uses. `ask-sdk-model`
  stays, it's a peer dependency of `ask-sdk-core`. No wrappers that hide
  nothing: a one-line function that passes its arguments straight on goes.
- No `??` fallback on a field the request type says is always there.
- A setting the skill can't run without (an env var, say) is checked when the
  Lambda loads, with one error naming everything missing, never per request.
- Alexa never speaks raw error text. Handlers throw, `logErrorHandler` logs
  the error, and anything said back is a plain sentence.
- A `Map` for keys that come from a request, objects only for keys written
  in the code.
- Dates come from `Temporal` or `date-fns`, never hand-rolled.
  `Date.now()` in the AudioPlayer token is just a unique number.
- The en-GB and en-US interaction models are the same rule written twice, so
  `test/interaction-models.test.js` checks they agree. A change to one goes
  in both.
- Tests are named for what they show, never `it('should ...')`, and every
  new test fails with the line it covers broken.
- Wrap Markdown prose at 80 columns. Tables, headings, URLs and code blocks
  stay on one line.
