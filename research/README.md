# Research & flows

- Save user-flow sketches and wireframes from [Excalidraw](https://excalidraw.com) here as `.excalidraw` files
  (VS Code: install the "Excalidraw" extension to edit them in place).
- Write flowcharts as [Mermaid](https://mermaid.js.org) code in Markdown. They render on GitHub, in the
  docs site (`apps/docs`) and in the handover deck (`apps/slides`).
- Security research: follow the [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) for auth,
  sessions, input validation and headers.

```mermaid
flowchart TD
  Visitor --> Landing --> SignUp[Sign up] --> Dashboard
  Landing --> Docs
```
