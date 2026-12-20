package com.musicstreaming.ingest

import org.springframework.boot.test.context.SpringBootTest
import org.springframework.boot.test.web.server.LocalServerPort
import java.net.URI
import java.net.http.HttpClient
import java.net.http.HttpRequest
import java.net.http.HttpResponse
import kotlin.test.Test
import kotlin.test.assertEquals

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class IngestApplicationTests(
    @param:LocalServerPort private val port: Int,
) {
    @Test
    fun `health endpoint reports up`() {
        val request = HttpRequest.newBuilder(URI("http://127.0.0.1:$port/actuator/health")).build()

        val response = HttpClient.newHttpClient().use { it.send(request, HttpResponse.BodyHandlers.ofString()) }

        assertEquals(200, response.statusCode())
    }
}
