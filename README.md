# @n8n-dev/n8n-nodes-amazonaws-codecommit

![amazonaws-codecommit Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-codecommit.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-codecommit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-codecommit API integrations by hand.**

Every time you connect n8n to amazonaws-codecommit, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-codecommit took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-codecommit
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-codecommit`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-codecommit API** → paste your API key
3. Drag the **amazonaws-codecommit** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (77 operations)</summary>

- Post Associate Approval Rule Template With Repository
- Post Batch Associate Approval Rule Template With Repositories
- Post Batch Describe Merge Conflicts
- Post Batch Disassociate Approval Rule Template From Repositories
- Post Batch Get Commits
- Post Batch Get Repositories
- Post Create Approval Rule Template
- Post Create Branch
- Post Create Commit
- Post Create Pull Request
- Post Create Pull Request Approval Rule
- Post Create Repository
- Post Create Unreferenced Merge Commit
- Post Delete Approval Rule Template
- Post Delete Branch
- Post Delete Comment Content
- Post Delete File
- Post Delete Pull Request Approval Rule
- Post Delete Repository
- Post Describe Merge Conflicts
- Post Describe Pull Request Events
- Post Disassociate Approval Rule Template From Repository
- Post Evaluate Pull Request Approval Rules
- Post Get Approval Rule Template
- Post Get Blob
- Post Get Branch
- Post Get Comment
- Post Get Comment Reactions
- Post Get Comments For Compared Commit
- Post Get Comments For Pull Request
- Post Get Commit
- Post Get Differences
- Post Get File
- Post Get Folder
- Post Get Merge Commit
- Post Get Merge Conflicts
- Post Get Merge Options
- Post Get Pull Request
- Post Get Pull Request Approval States
- Post Get Pull Request Override State
- Post Get Repository
- Post Get Repository Triggers
- Post List Approval Rule Templates
- Post List Associated Approval Rule Templates For Repository
- Post List Branches
- Post List Pull Requests
- Post List Repositories
- Post List Repositories For Approval Rule Template
- Post List Tags For Resource
- Post Merge Branches By Fast Forward
- Post Merge Branches By Squash
- Post Merge Branches By Three Way
- Post Merge Pull Request By Fast Forward
- Post Merge Pull Request By Squash
- Post Merge Pull Request By Three Way
- Post Override Pull Request Approval Rules
- Post Comment For Compared Commit
- Post Comment For Pull Request
- Post Comment Reply
- Post Put Comment Reaction
- Post Put File
- Post Put Repository Triggers
- Post Tag Resource
- Post Test Repository Triggers
- Post Untag Resource
- Post Update Approval Rule Template Content
- Post Update Approval Rule Template Description
- Post Update Approval Rule Template Name
- Post Update Comment
- Post Update Default Branch
- Post Update Pull Request Approval Rule Content
- Post Update Pull Request Approval State
- Post Update Pull Request Description
- Post Update Pull Request Status
- Post Update Pull Request Title
- Post Update Repository Description
- Post Update Repository Name

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-codecommit docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-codecommit OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-codecommit** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-codecommit API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
