# bull-monitor

Standard UI for [Bull](https://github.com/OptimalBits/bull) and [BullMQ](https://github.com/taskforcesh/bullmq).

[Demo](https://netoht.github.io/bull-monitor2)

## Usage

- [Express](https://github.com/netoht/bull-monitor2/tree/main/packages/express#usage)
- [Koa](https://github.com/netoht/bull-monitor2/tree/main/packages/koa#usage)
- [Hapi](https://github.com/netoht/bull-monitor2/tree/main/packages/hapi#usage)
- [Fastify](https://github.com/netoht/bull-monitor2/tree/main/packages/fastify#usage)
- [Nest](https://github.com/netoht/bull-monitor2/tree/main/examples/nest)
- [CLI](https://github.com/netoht/bull-monitor2/tree/main/packages/cli#usage)


## Development

### Prerequisites

- Node.js
- Docker

```sh
# Node version
nvm use 20

# Install root dependencies + Lerna tools
make deps
npx lerna bootstrap

# (Optional) Generate GraphQL types if you plan to change schema/resolvers:
make root.gen-ts-types
make ui.gen-ts-types
```

### Common Development Workflow

Open two terminals:

- Backend/core (packages/root)
  ```sh
  make root.dev
  ```
  Runs `tsc --watch`, recompiling to `dist/` on every save.

- UI (packages/ui)
  ```sh
  make ui.dev-with-mocks
  ```
  Starts Vite in dev mode with local mocks from `packages/ui/src/demo-mocks`, available at [http://localhost:8080](http://localhost:8080).

If you want to use a real backend, run `make ui.dev` and set `VITE_API_URL` as needed.

#### Other Useful Makefile Targets

- `make cli.dev` – work on the CLI package.
- `make fixture.bull-server` – launches a fake Bull server via Docker (see `fixtures/bull-server`), useful for testing the UI with real data (requires Docker running).
- `make ui.test` / `make root.test` – run unit test suites.

#### Final Tips

- Whenever you change dependencies in a package, use:
  ```sh
  npx lerna add <dep> --scope=@bull-monitor/<pkg>
  ```
  (Targets are also available as `make add-dep/...`.)
- If Vite complains about ports, adjust `packages/ui/package.json` or set a custom port:
  ```sh
  PORT=xxxx npm --prefix packages/ui run dev
  ```
- Before opening a PR, run:
  ```sh
  npx eslint packages/<pkg>
  npx tsc --noEmit -p packages/<pkg>/tsconfig.json
  ```
