package com.musicstreaming.ingest.dependencies

import org.apache.kafka.clients.admin.Admin
import org.apache.kafka.clients.admin.AdminClientConfig
import org.apache.kafka.clients.admin.NewTopic
import org.apache.kafka.clients.consumer.ConsumerConfig
import org.apache.kafka.clients.consumer.KafkaConsumer
import org.apache.kafka.clients.producer.KafkaProducer
import org.apache.kafka.clients.producer.ProducerConfig
import org.apache.kafka.clients.producer.ProducerRecord
import org.apache.kafka.common.errors.TimeoutException
import org.apache.kafka.common.serialization.StringDeserializer
import org.apache.kafka.common.serialization.StringSerializer
import java.time.Duration
import java.util.UUID
import java.util.concurrent.ExecutionException
import java.util.concurrent.TimeUnit
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertIs

class KafkaIT {

    private val bootstrapServers = Containers.kafka.bootstrapServers

    @Test
    fun `a record sent to a declared topic is read back`() {
        val topic = "probe-${UUID.randomUUID()}"
        Admin.create(mapOf(AdminClientConfig.BOOTSTRAP_SERVERS_CONFIG to bootstrapServers)).use { admin ->
            admin.createTopics(listOf(NewTopic(topic, 1, 1))).all().get(30, TimeUnit.SECONDS)
        }

        producer().use { it.send(ProducerRecord(topic, "track-1", "uploaded")).get(30, TimeUnit.SECONDS) }

        val received = consumer().use { consumer ->
            consumer.subscribe(listOf(topic))
            generateSequence { consumer.poll(Duration.ofMillis(500)) }
                .take(60)
                .flatMap { it.asSequence() }
                .first()
        }
        assertEquals("track-1" to "uploaded", received.key() to received.value())
    }

    @Test
    fun `sending to a topic nobody declared fails, as in the local stack`() {
        val failure = assertFailsWith<ExecutionException> {
            producer(maxBlock = Duration.ofSeconds(3)).use {
                it.send(ProducerRecord("undeclared-${UUID.randomUUID()}", "key", "value")).get(30, TimeUnit.SECONDS)
            }
        }

        assertIs<TimeoutException>(failure.cause)
    }

    private fun producer(maxBlock: Duration = Duration.ofSeconds(30)) = KafkaProducer<String, String>(
        mapOf(
            ProducerConfig.BOOTSTRAP_SERVERS_CONFIG to bootstrapServers,
            ProducerConfig.KEY_SERIALIZER_CLASS_CONFIG to StringSerializer::class.java,
            ProducerConfig.VALUE_SERIALIZER_CLASS_CONFIG to StringSerializer::class.java,
            ProducerConfig.MAX_BLOCK_MS_CONFIG to maxBlock.toMillis().toInt(),
            ProducerConfig.REQUEST_TIMEOUT_MS_CONFIG to 10_000,
            // Must be at least linger.ms + request.timeout.ms.
            ProducerConfig.DELIVERY_TIMEOUT_MS_CONFIG to 20_000,
        ),
    )

    private fun consumer() = KafkaConsumer<String, String>(
        mapOf(
            ConsumerConfig.BOOTSTRAP_SERVERS_CONFIG to bootstrapServers,
            ConsumerConfig.GROUP_ID_CONFIG to "probe-${UUID.randomUUID()}",
            ConsumerConfig.AUTO_OFFSET_RESET_CONFIG to "earliest",
            ConsumerConfig.KEY_DESERIALIZER_CLASS_CONFIG to StringDeserializer::class.java,
            ConsumerConfig.VALUE_DESERIALIZER_CLASS_CONFIG to StringDeserializer::class.java,
            ConsumerConfig.DEFAULT_API_TIMEOUT_MS_CONFIG to 30_000,
        ),
    )
}
