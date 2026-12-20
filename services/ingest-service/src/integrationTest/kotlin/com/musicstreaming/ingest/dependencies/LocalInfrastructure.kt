package com.musicstreaming.ingest.dependencies

import org.yaml.snakeyaml.LoaderOptions
import org.yaml.snakeyaml.Yaml
import org.yaml.snakeyaml.constructor.SafeConstructor
import java.nio.file.Files
import java.nio.file.Path

/**
 * Reads `infra/local/compose.yaml`, so that test containers use exactly the images and
 * settings of the local stack. Image versions are written down in that file only.
 */
object LocalInfrastructure {

    /** `infra/local`, passed in by the Gradle `integrationTest` task. */
    val dir: Path = Path.of(
        System.getProperty("infra.local.dir")
            ?: error("System property infra.local.dir is not set. Run the tests with ./gradlew integrationTest."),
    )

    private val services: Map<String, Map<String, Any?>> by lazy {
        val yaml = Yaml(SafeConstructor(LoaderOptions()))
        val root: Map<String, Any?> = Files.newBufferedReader(dir.resolve("compose.yaml")).use { yaml.load(it) }
        @Suppress("UNCHECKED_CAST")
        root["services"] as Map<String, Map<String, Any?>>
    }

    val serviceNames: Set<String> get() = services.keys

    fun image(service: String): String =
        service(service)["image"] as? String ?: error("Service '$service' in compose.yaml has no image")

    @Suppress("UNCHECKED_CAST")
    fun command(service: String): List<String> = service(service)["command"] as? List<String> ?: emptyList()

    /** One environment value, with Compose's `${NAME:-default}` reduced to its default. */
    fun environment(service: String, name: String): String {
        @Suppress("UNCHECKED_CAST")
        val environment = service(service)["environment"] as? Map<String, Any?> ?: emptyMap()
        val value = environment[name]?.toString() ?: error("Service '$service' in compose.yaml does not set $name")
        return DEFAULTED.replace(value) { it.groupValues[1] }
    }

    private fun service(name: String): Map<String, Any?> =
        services[name] ?: error("compose.yaml has no service '$name'")

    private val DEFAULTED = Regex("""\$\{[A-Z0-9_]+:-([^}]*)}""")
}
