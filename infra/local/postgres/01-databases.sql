-- Runs once, when the postgres-data volume is first created.
-- One database and one login per service (ADR-0006). Local passwords only.
CREATE ROLE ingest LOGIN PASSWORD 'local-only';
CREATE DATABASE ingest OWNER ingest;

CREATE ROLE catalog LOGIN PASSWORD 'local-only';
CREATE DATABASE catalog OWNER catalog;

CREATE ROLE playback LOGIN PASSWORD 'local-only';
CREATE DATABASE playback OWNER playback;

-- By default every role may connect to every database; close that door.
REVOKE CONNECT ON DATABASE ingest, catalog, playback FROM PUBLIC;
