# Rulefy

**Build automations for Telegram Business.**

Rulefy is an open-source automation platform for Telegram Business. It aims to make creating, managing, and running automations simple and accessible — without requiring users to write code.

---

> [!CAUTION]
> Rulefy is currently in active development and is not yet production-ready.
>
> Features, APIs, and configuration formats may change frequently without prior notice. Expect bugs, incomplete functionality, and breaking changes between updates.
>
> You are welcome to try it out and report issues but use it at your own risk—do not rely on it for critical tasks just yet.

---

## ✨ Vision

Rulefy aims to provide a flexible automation platform with a focus on simplicity, privacy, and self-hosting.

Planned capabilities:

- **Visual automation builder** — create automations using blocks and connections.
- **Sequence editor** — build workflows using a simple step-by-step interface.
- **Telegram Business integration** — interact with Telegram Business accounts.
- **Extensible actions** — connect APIs and external services to your workflows.
- **Privacy-first approach** — keep control over your data.
- **Self-hosting** — run your own instance of Rulefy.

## 🛠 Tech Stack

| Component | Technology |
|---|---|
| Runtime | Bun |
| Language | TypeScript |
| Backend | Hono |
| Telegram integration | grammY |
| Frontend | React |
| Database | PostgreSQL |
| ORM | Prisma |

## 📁 Project Structure

```text
rulefybot/
├── apps/
│   ├── server/       # Backend application
│   └── mini-app/     # Telegram Mini App
│
├── packages/
│   └── shared/       # Shared types and schemas
│
├── .env.example
├── package.json
└── README.md
```

## 🚀 Getting Started

### Requirements

- [Bun](https://bun.sh/)
- A Telegram Bot Token from [@BotFather](https://t.me/BotFather)
- PostgreSQL

## 🔒 Privacy

Privacy is an important part of Rulefy's design.

The project aims to follow these principles:

- No unnecessary message storage.
- Data collection should be transparent and configurable.
- Users should retain control over their data.
- Self-hosting should remain a first-class option.

## 🗺 Roadmap

- [ ] Initial Telegram bot setup
- [ ] Telegram Business integration
- [ ] Backend API
- [ ] Mini App interface
- [ ] Automation engine
- [ ] Sequence editor
- [ ] Visual flow editor
- [ ] Database integration
- [ ] External API integrations
- [ ] Optional message protection

## 🤝 Contributing

Contributions, ideas, bug reports, and suggestions are welcome.

Before submitting significant changes, please consider opening an issue to discuss your proposal.

## 📄 License

Rulefy is licensed under the **GNU Affero General Public License v3.0 only (AGPL-3.0-only)**.

See the [LICENSE](./LICENSE) file for the full license text.
