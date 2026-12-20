package com.musicstreaming.ingest.dependencies

import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertTrue

class LocalInfrastructureTest {

    @Test
    fun `every image in compose yaml is pinned to an exact version`() {
        LocalInfrastructure.serviceNames.forEach { service ->
            val image = LocalInfrastructure.image(service)
            val tag = image.substringAfterLast(':', missingDelimiterValue = "")
            assertTrue(tag.isNotEmpty() && tag != "latest", "$service uses '$image'; pin an exact version")
        }
    }

    @Test
    fun `the containers used by the tests are services of the local stack`() {
        assertContains(LocalInfrastructure.serviceNames, "postgres")
        assertContains(LocalInfrastructure.serviceNames, "kafka")
        assertContains(LocalInfrastructure.serviceNames, "object-storage")
    }
}
