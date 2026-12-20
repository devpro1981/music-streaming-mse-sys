import org.springframework.boot.gradle.plugin.SpringBootPlugin

plugins {
    alias(libs.plugins.kotlin.jvm)
    alias(libs.plugins.kotlin.spring)
    alias(libs.plugins.spring.boot)
}

group = "com.musicstreaming"
version = "0.1.0-SNAPSHOT"

kotlin {
    jvmToolchain(25)
}

dependencies {
    implementation(platform(SpringBootPlugin.BOM_COORDINATES))
    implementation(libs.spring.boot.starter.webmvc)
    implementation(libs.spring.boot.starter.actuator)
    implementation(libs.jackson.module.kotlin)
    implementation(libs.kotlin.reflect)

    testImplementation(libs.spring.boot.starter.webmvc.test)
    testImplementation(libs.kotlin.test.junit5)
    testRuntimeOnly(libs.junit.platform.launcher)
}

// Fast tests stay in `test`. Tests that start containers live in src/integrationTest,
// so they can be run on their own and need Docker only there.
testing {
    suites {
        register<JvmTestSuite>("integrationTest") {
            dependencies {
                implementation(project())
                implementation(platform(SpringBootPlugin.BOM_COORDINATES))
                implementation(platform(libs.aws.sdk.bom))
                implementation(libs.kotlin.test.junit5)
                implementation(libs.testcontainers.postgresql)
                implementation(libs.testcontainers.kafka)
                implementation(libs.postgresql)
                implementation(libs.kafka.clients)
                implementation(libs.aws.sdk.s3)
                implementation(libs.snakeyaml)
                runtimeOnly(libs.junit.platform.launcher)
            }
            targets.configureEach {
                testTask.configure {
                    // The containers are built from infra/local, so that folder is an input:
                    // changing an image tag there makes Gradle run these tests again.
                    jvmArgumentProviders += InfraLocalDir(rootProject.file("infra/local"))
                    shouldRunAfter(tasks.test)
                }
            }
        }
    }
}

tasks.check {
    dependsOn(testing.suites.named("integrationTest"))
}

tasks.withType<Test>().configureEach {
    useJUnitPlatform()
}

/** Passes the local infrastructure folder to the tests and tracks its files as a task input. */
class InfraLocalDir(
    @get:InputDirectory
    @get:PathSensitive(PathSensitivity.RELATIVE)
    val dir: File,
) : CommandLineArgumentProvider {
    override fun asArguments() = listOf("-Dinfra.local.dir=${dir.absolutePath}")
}
