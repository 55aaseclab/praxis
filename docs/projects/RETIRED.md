# Projects retired

Projects was retired from the Praxis distribution on 2026-11-25 (platform release v0.1.163). The application repository `github.com/55aaseclab/projects` was deleted at the same time.

This directory preserves the app's final public documents at source commit `88c1d7bc437df3d7aa9b44fa67a15a358692a42e`:

| Document | English | Simplified Chinese |
| --- | --- | --- |
| App guide | [README.md](README.md) | [README.zh-CN.md](README.zh-CN.md) |
| Requirements | [PRD.en.md](PRD.en.md) | [PRD.md](PRD.md) |
| Roadmap | [ROADMAP.en.md](ROADMAP.en.md) | [ROADMAP.md](ROADMAP.md) |
| Provider contract | [PRAXIS-PROVIDER.md](PRAXIS-PROVIDER.md) | — |

Projects is no longer part of the installed distribution, the workbench, the app catalog or the OAuth/MCP consent surface. The managed service, business adapter and MCP tools were removed with it. Existing installations keep their own working data: the app-owned `projects.db` stays where the owning installation stored it.
