+++
title = "Ash Framework Wrapped: 2026"
description = "A year of Ash in numbers: the releases, the packages, the talks, and the people who made it all happen."
date = 2027-01-01T12:00:00Z
authors = ["Zach Daniel"]

[taxonomies]
tags = ["ash", "community"]

[extra]
og_image = "images/blog/ash-framework-wrapped-2026/og.png"
+++

Spotify gets to do one of these every year, so why can't we?

I went and pulled the numbers for 2026 from GitHub, Hex, YouTube and a few other places, across every public `ash-project` repo plus [AshAuthentication](https://github.com/team-alembic/ash_authentication) and [AshAuthenticationPhoenix](https://github.com/team-alembic/ash_authentication_phoenix). Let's dive in!

{{ <ui.stats items={[["1,486", "pull requests merged, not counting bots"], ["298", "people who got one merged"], ["526", "releases to Hex"], ["96", "new packages from the community"]]} /> }}

## 198 first-timers

Of the 298 people who had a pull request merged this year, 198 had never had one merged in any of these repos before. That's two thirds of them! In 2025 we had 277 contributors, and in 2024 it was 184.

We also closed 890 issues and only 722 were opened, so the backlog actually *shrank*. I don't expect to be able to say that every year 😅

{{ <ui.bar_chart caption="Pull requests merged each month of 2026, not counting bots" label="Month" unit="Pull requests" max={211} rows={[["January", 88], ["February", 129], ["March", 107], ["April", 84], ["May", 75], ["June", 90], ["July", 75], ["August", 159], ["September", 120], ["October", 153], ["November", 195], ["December", 211]]} /> }}

Apparently nobody took December off.

Here are the ten people with the most merged pull requests. I left myself out, because I push straight to `main` like an animal and the number would be meaningless.

{{ <ui.bar_chart caption="Most pull requests merged in 2026" label="Contributor" unit="Pull requests" max={179} rows={[["James Harton", 179], ["Paul Schoenfelder", 107], ["Matt Beanland", 103], ["Leon Qadirie", 59], ["Barnabas Jovanovics", 47], ["Jinkyou Son", 46], ["Rebecca Le", 37], ["Jechol Lee", 36], ["Torkild Kjevik", 30], ["Glenn Rempe", 28]]} /> }}

Pull requests are only one way to count, of course. They don't show you who was answering questions in Discord, or writing up a really good bug report. Our contributors of the month to close out the year were [Matt](/community/contributors-of-the-month/matt-beanland/) in October for temporal resources, [Simon Bergström](/community/contributors-of-the-month/simon-bergstrom/) in November for WebAuthn, and [Paul](/community/contributors-of-the-month/paul-schoenfelder/) in December for AshStorage.

## What we shipped

Ash itself went from 3.12 to 3.43 this year, over 104 releases. That's one every three and a half days. Some highlights from across the ecosystem:

- **January:** [Reactor](https://hexdocs.pm/reactor) hit 1.0.
- **February:** [usage_rules](https://hexdocs.pm/usage_rules) was rebuilt to be config-driven, with support for agent skills.
- **March:** Ash 3.23 added pipelines, for reusing action logic.
- **April:** AshAdmin got a whole new UI (with dark mode!), relationships learned to go `through` other relationships, and we announced [AshStorage](https://github.com/ash-project/ash_storage) for attachments and files. Paul Schoenfelder has since landed 99 of its 127 pull requests. It's not on Hex yet, but it already has 90 stars.
- **May:** [AshLua](https://hexdocs.pm/ash_lua) lets you call your actions from Lua scripts, and [AshAuthentication OAuth2 Server](https://hexdocs.pm/ash_authentication_oauth2_server) turns your app into an OAuth 2.1 authorization server.
- **June:** `Ash.update_many/4`.
- **August:** [AshAi](https://hexdocs.pm/ash_ai) went 1.0. By the end of the year it also had tool search, tool call approval, and an MCP client.
- **October:** the big one. [Temporal resources](/blog/introducing-temporal-resources/), [signals](/blog/introducing-signals/) and [AshScim](https://hexdocs.pm/ash_scim) all came out within two weeks of each other. Oh, and Rebecca rebuilt this entire website.
- **December:** encrypted and HMAC types, and expression validations.

## AshAuthentication

Auth had a huge year, so it gets its own section. Between AshAuthentication and AshAuthenticationPhoenix there were 163 merged pull requests from 43 people, and 54 releases. James Harton alone did 96 of those pull requests. Wild.

Most of that work went into AshAuthentication 5.0 and AshAuthenticationPhoenix 3.0, which are both in release candidates right now. Here's some of what's in them:

- Passkeys, via WebAuthn
- TOTP, one-time passwords, and recovery codes
- Okta and Microsoft strategies, and dynamic OIDC for when each of your customers brings their own identity provider
- Brute-force protection for password and magic link sign-in
- Igniter installers for the new strategies, and Phoenix components to go with them

The community has been building strategies too: [Swedish BankID](https://hex.pm/packages/ash_authentication_bankid), [Kubernetes service accounts](https://hex.pm/packages/ash_authentication_kubernetes), and [AgentSpaces](https://hex.pm/packages/ash_authentication_agentspaces), which snuck in on December 31st.

My favorite auth story of the year comes from Remote, who built an internal AI assistant called [Sherlock](https://engineering.remote.com/blog/sherlock/) with Ash. On adding Okta sign-in:

> The full authentication system took under an hour.

## The ecosystem doubled

There are 191 packages on Hex that depend on Ash, and more than half of them, 99, were first published this year. We published three of those. The other 96 came from all of you.

{{ <ui.stats items={[["92", "published before 2026"], ["99", "published in 2026"]]} /> }}

I can't list them all, but here's a taste:

- **Data layers:** [ScyllaDB](https://hex.pm/packages/ash_scylla), [ClickHouse](https://hex.pm/packages/ash_clickhouse), [MongoDB](https://hex.pm/packages/ash_mongodb), [ArcadeDB](https://hex.pm/packages/ash_arcadic) and [Apache AGE](https://hex.pm/packages/ash_age). Five new databases in one year!
- **APIs and clients:** [ash_grpc](https://hex.pm/packages/ash_grpc), [ash_oaskit](https://hex.pm/packages/ash_oaskit) for OpenAPI specs, and [ash_gleam](https://hex.pm/packages/ash_gleam), which generates type-safe Gleam clients.
- **Authorization:** [ash_grant](https://hex.pm/packages/ash_grant) for permission strings, and [ash_authzed](https://hex.pm/packages/ash_authzed) for Zanzibar-style relationships with SpiceDB.
- **The stuff every app needs eventually:** [ash_hooks](https://hex.pm/packages/ash_hooks) for webhooks, [ash_onetime](https://hex.pm/packages/ash_onetime) for idempotency, [ash_billing](https://hex.pm/packages/ash_billing), [ash_workflow](https://hex.pm/packages/ash_workflow), and [search_ash](https://hex.pm/packages/search_ash) for full-text search.
- **AI:** [ash_jido](https://hex.pm/packages/ash_jido) connects Ash to the Jido agent ecosystem.
- **UI:** [mishka_gervaz](https://hex.pm/packages/mishka_gervaz) for declarative tables and forms, [ash_tui](https://hex.pm/packages/ash_tui) for exploring your app from the terminal, and [flicker](https://hex.pm/packages/flicker), a searchable select for LiveView.

It isn't only Ash, either. 59 new packages depend on [Spark](https://hex.pm/packages/spark), which powers all of our DSLs, and 161 depend on [Igniter](https://hex.pm/packages/igniter). There's some overlap between those and the Ash ones, but still.

## Are people actually using it?

It sure looks like it!

{{ <ui.stats items={[["2.97M", "all-time downloads of Ash"], ["891K", "of those in the last 90 days"], ["27%", "of State of Elixir respondents use Ash"]]} /> }}

Read those first two again. Ash has been on Hex since 2019, and 30% of its downloads happened in the last 90 days. A lot of downloads are CI, so don't read that as a number of users, but it's going in the right direction.

The [State of Elixir survey](https://elixir-hub.com/surveys/2026) had Ash at 27.1%, up from [24.3% in 2025](https://elixir-hub.com/surveys/2025). It was a smaller sample this time (586 people, down from 1,018), so take it with a grain of salt.

We also picked up 1,088 GitHub stars across all of the repos, 369 of them on [ash](https://github.com/ash-project/ash) itself. And [Craftplan](https://github.com/puemos/craftplan), an open source production management tool built with Ash, [hit 577 points on Hacker News](https://news.ycombinator.com/item?id=46847690). It started out as a tool for the author's wife's bakery 🥖

## The hard part

It wasn't all new features and conference talks. We published 148 security advisories across the ecosystem this year, and 9 of them were critical. A lot of them came out of an AI-driven audit by Peter Ullrich, and I wrote about how that felt, and what I think it means, in [Concentrated Liability](/blog/concentrated-liability/).

If there's one thing you do after reading this, make it `mix deps.update --all`. And then `mix hex.audit`.

## On stage

The highlight for me was [AshConf](https://luma.com/wz4z0iz6), on October 3rd in Varberg, Sweden, right after Goatmire. It was a full day of Ash, with 69 people and seven talks. And you can watch all of them:

- [Adoption of Ash in a Mature & Complex Codebase](https://www.youtube.com/watch?v=HNEDyKY1Gcs), the keynote, by Alykhan Jetha
- [When Time Meets State](https://www.youtube.com/watch?v=KhIuEShKUgA) by Conor Sinclair
- [Ash Typescript](https://www.youtube.com/watch?v=T1K-RC6fcjo) by Torkild Kjevik
- [Designing Human-Computer Interactions with Ash](https://www.youtube.com/watch?v=n6Dq6MwjwzA) by Alex Slade
- [AshRemote + AshMultiDataLayer](https://www.youtube.com/watch?v=SMQhQusDq5U) by Barnabas Jovanovics
- [Paging Before the Customer Notices: Declarative Business Metrics](https://www.youtube.com/watch?v=dkzY22yaw4Q) by Maciej Małecki
- [Precision Domain Modeling](https://www.youtube.com/watch?v=Pvvb-uSnNbM) by Josh Price

Ash made it to plenty of other stages too:

- **ElixirConf EU, Málaga:** [Model the work: Real Life workloads with Ash & Oban](https://www.youtube.com/watch?v=ZhUfURGmlqY)
- **ElixirConf US, Chicago:** my keynote, [Exoskeletons, not Autopilots](https://www.youtube.com/watch?v=7smgEJkgqO8)
- **Goatmire, Varberg:** Rebecca Le's [Video Game Archaeology with Elixir](https://www.youtube.com/watch?v=yx4oOfY6uiI) and James Harton's [Beam Bots: Robotics on the BEAM](https://www.youtube.com/watch?v=l9fT0YmOTy4) (built on Spark)
- **HKOSCon, Hong Kong:** [Do More with Less](https://www.youtube.com/watch?v=R8aoqH39r7g) by Allen Wyma
- **Elixir Berlin:** [Model Your Domain, Derive the Rest](https://www.youtube.com/watch?v=5XTme98dBx0) by Tim Pritlove
- **Erlang Workshop:** [Reactor Under the Hood](https://www.youtube.com/watch?v=VuUJA5I5bh0)

## Worth your time

If you've got some holiday left to fill:

- **Watch:** [Ash Framework in 11 minutes](https://www.youtube.com/watch?v=dDP1I2d3CB4), [Build a "Code Mode" MCP Server in Elixir](https://www.youtube.com/watch?v=xejfNsxjK3o), [Adding Time to Your Ash Resources](https://www.youtube.com/watch?v=9eeKUQBKBZo), and [the GOTO book club episode](https://www.youtube.com/watch?v=rjLEG38jM2g) where Rebecca and I talk about [the book](https://pragprog.com/titles/ldash/ash-framework/).
- **Listen:** [Owning Your AI Stack](https://smartlogic.io/podcast/elixir-wizards/s15-e12-owning-your-ai-stack-zach-daniel/) on Elixir Wizards, [Rationale, Design, and Adoption](https://www.youtube.com/watch?v=j3ntfR0qdCA) on BEAM There, Done That, and [Josh Price on Ash & Alembic](https://www.youtube.com/watch?v=P_97c6fXfAQ) on Elixir Mentor.
- **Read:** [Domains and Resources in Ash](https://blog.appsignal.com/2026/01/13/domains-and-resources-in-ash-for-elixir.html) from AppSignal, [Introduction to Ash framework](https://curiosum.com/blog/introduction-ash-framework) from Curiosum, [Ash Framework: How It Works and When To Use It?](https://elixirator.com/blog/ash-framework-how-it-works-and-when-to-use-it/) from Elixirator, and [Bring new data layers to Ash](https://dev.to/manhvanvu/bring-new-data-layers-to-ash-3m3j) by the author of the ScyllaDB and ClickHouse ones.

## What did I miss?

Almost certainly something! If you gave a talk, wrote a post, or published a package that should be in here, come tell me in [Discord](https://discord.gg/D7FNG2q) and I'll add it. There are about 2,200 of us in there now.

And if you've been meaning to open your first pull request, 198 people beat you to it this year. Come be one of the first in 2027 🥳

---

*The fine print: GitHub and Hex numbers were pulled on January 1st, 2027. Pull requests and issues cover the public `ash-project` repos (except this website) and the two AshAuthentication repos. Releases cover the 45 packages from those repos and AshDiagram, and include release candidates. "Community" packages are ones on Hex that depend on `ash` and don't come from those repos.*
