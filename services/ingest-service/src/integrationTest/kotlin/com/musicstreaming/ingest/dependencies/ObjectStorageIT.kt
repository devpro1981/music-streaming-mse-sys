package com.musicstreaming.ingest.dependencies

import software.amazon.awssdk.auth.credentials.AwsBasicCredentials
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider
import software.amazon.awssdk.core.sync.RequestBody
import software.amazon.awssdk.regions.Region
import software.amazon.awssdk.services.s3.S3Client
import java.net.URI
import java.time.Duration
import java.util.UUID
import kotlin.test.AfterTest
import kotlin.test.Test
import kotlin.test.assertContentEquals
import kotlin.test.assertEquals

class ObjectStorageIT {

    private val storage = Containers.objectStorage

    private val s3: S3Client = S3Client.builder()
        .endpointOverride(URI("http://${storage.host}:${storage.getMappedPort(Containers.S3_PORT)}"))
        // SeaweedFS ignores the region, but the SDK needs one to sign requests.
        .region(Region.US_EAST_1)
        .credentialsProvider(
            StaticCredentialsProvider.create(
                AwsBasicCredentials.create(
                    LocalInfrastructure.environment("object-storage", "AWS_ACCESS_KEY_ID"),
                    LocalInfrastructure.environment("object-storage", "AWS_SECRET_ACCESS_KEY"),
                ),
            ),
        )
        // Bucket in the path (http://host/bucket/key), because there is no DNS for bucket subdomains.
        .forcePathStyle(true)
        .overrideConfiguration { it.apiCallTimeout(Duration.ofSeconds(30)) }
        .build()

    @AfterTest
    fun closeClient() = s3.close()

    @Test
    fun `both buckets of the local stack exist`() {
        val buckets = s3.listBuckets().buckets().map { it.name() }.toSet()

        assertEquals(setOf("originals", "segments"), buckets)
    }

    @Test
    fun `an object written to originals is read back unchanged`() {
        val key = "${UUID.randomUUID()}/source"
        val bytes = ByteArray(64 * 1024) { (it % 251).toByte() }

        s3.putObject({ it.bucket("originals").key(key) }, RequestBody.fromBytes(bytes))
        val readBack = s3.getObjectAsBytes { it.bucket("originals").key(key) }.asByteArray()

        assertContentEquals(bytes, readBack)
    }
}
