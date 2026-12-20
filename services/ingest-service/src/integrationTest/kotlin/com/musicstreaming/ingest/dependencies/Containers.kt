package com.musicstreaming.ingest.dependencies

import org.testcontainers.containers.GenericContainer
import org.testcontainers.containers.wait.strategy.Wait
import org.testcontainers.kafka.KafkaContainer
import org.testcontainers.postgresql.PostgreSQLContainer
import org.testcontainers.utility.DockerImageName
import org.testcontainers.utility.MountableFile
import java.time.Duration

/**
 * One container per dependency, started on first use and shared by every test in the JVM.
 * Testcontainers maps each port to a free random host port and removes the containers
 * when the JVM exits, so the tests never touch a stack started with Docker Compose.
 */
object Containers {

    val postgres: PostgreSQLContainer by lazy {
        PostgreSQLContainer(DockerImageName.parse(LocalInfrastructure.image("postgres")))
            .withUsername("postgres")
            .withPassword(LocalInfrastructure.environment("postgres", "POSTGRES_PASSWORD"))
            // The same script that creates one database and one login per service locally.
            .withCopyFileToContainer(
                MountableFile.forHostPath(LocalInfrastructure.dir.resolve("postgres/01-databases.sql")),
                "/docker-entrypoint-initdb.d/01-databases.sql",
            )
            .also { it.start() }
    }

    val kafka: KafkaContainer by lazy {
        KafkaContainer(DockerImageName.parse(LocalInfrastructure.image("kafka")))
            // KafkaContainer sets up its own listeners; take only the behaviour the tests rely on.
            .withEnv(
                "KAFKA_AUTO_CREATE_TOPICS_ENABLE",
                LocalInfrastructure.environment("kafka", "KAFKA_AUTO_CREATE_TOPICS_ENABLE"),
            )
            // The image defaults to a 1 GiB heap. A test broker needs far less, and a small
            // Docker VM (Colima defaults to 2 GiB) must also hold the Compose stack.
            .withEnv("KAFKA_HEAP_OPTS", "-Xms128m -Xmx256m")
            .also { it.start() }
    }

    val objectStorage: GenericContainer<*> by lazy {
        GenericContainer(DockerImageName.parse(LocalInfrastructure.image("object-storage")))
            .withCommand(*LocalInfrastructure.command("object-storage").toTypedArray())
            .withEnv(
                listOf("AWS_ACCESS_KEY_ID", "AWS_SECRET_ACCESS_KEY", "S3_BUCKET")
                    .associateWith { LocalInfrastructure.environment("object-storage", it) },
            )
            .withExposedPorts(S3_PORT)
            .waitingFor(Wait.forHttp("/healthz").forPort(S3_PORT).withStartupTimeout(Duration.ofMinutes(2)))
            .also { it.start() }
    }

    const val S3_PORT = 8333
}
