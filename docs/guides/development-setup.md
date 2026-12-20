# Development setup

## Tools

| Tool | Version | Notes |
|---|---|---|
| JDK | 17 or newer to run Gradle | Gradle downloads JDK 25 for compiling if none is found. Installing Azul Zulu 25 covers both |
| Node | 22 or newer | Runs the workspace tools, and the web app later |
| Docker | With Compose v2 | Docker Desktop, or Colima on macOS |
| ffmpeg | 6 or newer | Needed from ST-007 |
| Git, Claude Code | Current | |

## First run

```bash
docker compose -f infra/local/compose.yaml up -d --wait
./gradlew build
node tools/check.mjs
./gradlew :services:ingest-service:bootRun
```

Then open `http://127.0.0.1:8081/actuator/health`.

The build, the containers and the health endpoint have been run on macOS, but not on Windows. [ST-001](../project-management/stories/ST-001-verify-the-foundation-on-a-development-machine.md) records the result below.

## Repository

The repository is `devpro1981/music-streaming-mse-sys` on GitHub. `main` holds reviewed work, and changes arrive through a pull request from a branch. The foundation is on `feature/init-implement`.

```bash
git clone git@github.com:devpro1981/music-streaming-mse-sys.git
```

Git records that `gradlew` is executable. If it was ever added from Windows without that, run `git update-index --chmod=+x gradlew`.

### If the Gradle download stalls

`./gradlew` downloads Gradle itself and ignores any version on your `PATH`. On macOS the download timed out while Kaspersky was active, and worked after its protection was switched off and on again. If that happens, download the file with `curl`, check it against the `.sha256` file at the same address, and put it in the folder under `~/.gradle/wrapper/dists/gradle-<version>-bin/`.

## IntelliJ IDEA

Open the repository root, not a single service, and choose the Gradle project if asked. Every service listed in `settings.gradle.kts` is imported. In the Gradle settings, keep the distribution on the wrapper and use JDK 25 as the Gradle JVM. No IDE files are committed.

## Integration tests

Tests under `src/integrationTest` start their own PostgreSQL, Kafka and SeaweedFS with Testcontainers. Their images and settings are read from `infra/local/compose.yaml`, so they need Docker but not the Compose stack. They use random ports and can run while the stack is up. `./gradlew build` runs them, and so does CI.

```bash
./gradlew :services:ingest-service:integrationTest
```

With Colima, Testcontainers does not find Docker by itself. Add this to your shell profile:

```bash
export DOCKER_HOST="unix://$HOME/.colima/default/docker.sock"
export TESTCONTAINERS_DOCKER_SOCKET_OVERRIDE=/var/run/docker.sock
```

A `docker.host` line in `~/.testcontainers.properties` that points at another runtime, such as Docker Desktop, makes the tests try that runtime instead. Remove the line or correct it.

Give the Colima VM at least 4 GiB, for example with `colima start --memory 4`. With the default 2 GiB, Kubernetes enabled and the Compose stack up, running the tests got the Compose Kafka container killed for lack of memory.

## Local infrastructure

Addresses, logins and reset commands are in [infra](../../infra/README.md).

## Verified versions

| Date | Machine | JDK | Docker | Result |
|---|---|---|---|---|
| 2026-12-20 | macOS | OpenJDK 25.0.1 | 29.5.2 | Build, containers, logins, buckets, Kafka, the health endpoint and a run from IntelliJ passed |
