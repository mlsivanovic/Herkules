# ChatGPT plan access for Herkules

Herkules currently prepares a prompt and accepts a pasted reply. No direct ChatGPT connection is enabled. The [MIT license](../LICENSE) covers the project's own code. Dependencies and third-party material retain their licenses. Publishing the source under MIT does not grant OpenAI access.

## Which route fits?

| Distribution | Next step |
| --- | --- |
| [GitHub Pages PWA](https://mlsivanovic.github.io/Herkules/) | Follow the [hosted app guidance](https://developers.openai.com/siwc/token-sharing-open-source) and ask OpenAI about plan access for the hosted version. The static site cannot handle a confidential client secret. |
| Android package `dev.mlsivanovic.herkules` | Ask whether the locally bundled Capacitor build with Supabase sync qualifies for [dynamic registration](https://developers.openai.com/siwc/token-sharing-open-source/sign-in). That flow requires a stable installation ID and a native HTTP listener on 127.0.0.1. The WebView origin is not that listener. |
| Approved mobile client | Follow the [Android instructions](https://developers.openai.com/siwc/native-mobile). Open Chrome Custom Tabs and use a verified HTTPS App Link or backend callback. These are separate from dynamic registration. |

## Interest form draft

The [OpenAI interest form](https://openai.com/form/sign-in-with-chatgpt-interest/) targets commercial partners. Confirm how to identify an independent project if there is no company. The maintainer supplies their actual work email, first and last names, and company. Job title is optional. No request has been submitted.

- Website URL — https://mlsivanovic.github.io/Herkules/
- Capability — Sign in and ChatGPT plan use for AI requests
- Product description

> Herkules is an MIT-licensed, offline-first workout planner and training log for Android and the web (https://github.com/mlsivanovic/Herkules). Users currently copy a training summary to an assistant and paste a reply for review. We want users to authorize their own ChatGPT plan for on-demand training reviews, routine adjustments and program generation. Users would preview the data, initiate each request and approve changes. We use Supabase for Herkules accounts and synchronization. Does the locally bundled Capacitor Android app qualify for the open-source flow when inference runs directly from the phone? What approval is available for our GitHub Pages PWA and for Android if a registered mobile client is required?

## Before connecting real accounts

1. Confirm eligibility for each build and the target account. [Sign-in and plan authorization](https://developers.openai.com/siwc/quickstart) are separate. Keep Supabase as the Herkules login. Do not send workout data during sign-in.
2. For the partner route, [register the client](https://developers.openai.com/siwc/request-client-id) per environment after access is available. Register exact HTTPS callbacks outside hash routes. Arrange a controlled domain for Android App Links and publish the association with the signing certificate. A Pages project subpath alone cannot publish the host-root association file.
3. Use PKCE, state and nonce. Validate identity, granted permissions and account binding. Protect credentials with platform storage or the approved backend. Exclude credentials from shared app state, logs, backups and the service worker. Support disconnection and account changes.
4. Publish a data-use notice covering optional workout data, readiness inputs, free text, sync, retention and deletion. Preview the outgoing payload. Exclude identifiers, other athletes' records and unrelated private data. Require an explicit action for each request.
5. Test with synthetic data against the [current request limitations](https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations). Reuse the existing reply validation and user approval flow. Test denied permissions, expired credentials, offline use, interrupted replies, quota limits and stale recommendations. Keep manual sharing available and never switch silently to paid API usage.
