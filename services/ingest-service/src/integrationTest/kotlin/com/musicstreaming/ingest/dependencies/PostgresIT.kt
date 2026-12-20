package com.musicstreaming.ingest.dependencies

import org.postgresql.util.PSQLException
import java.sql.Connection
import java.sql.DriverManager
import java.util.Properties
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith

class PostgresIT {

    private val postgres = Containers.postgres

    @Test
    fun `the ingest login writes and reads its own database`() {
        connect(database = "ingest").use { connection ->
            connection.createStatement().use { it.execute("CREATE TABLE probe (id int PRIMARY KEY, note text NOT NULL)") }
            connection.prepareStatement("INSERT INTO probe VALUES (?, ?)").use {
                it.setInt(1, 1)
                it.setString(2, "written by the test")
                it.executeUpdate()
            }

            val note = connection.prepareStatement("SELECT note FROM probe WHERE id = ?").use {
                it.setInt(1, 1)
                it.executeQuery().use { rows -> rows.next(); rows.getString("note") }
            }

            assertEquals("written by the test", note)
        }
    }

    @Test
    fun `the ingest login cannot connect to another service's database`() {
        val refused = assertFailsWith<PSQLException> { connect(database = "catalog").close() }

        assertContains(refused.message.orEmpty(), "permission denied")
    }

    private fun connect(database: String): Connection {
        val url = "jdbc:postgresql://${postgres.host}:${postgres.firstMappedPort}/$database"
        val properties = Properties().apply {
            // Login created by infra/local/postgres/01-databases.sql. Local only.
            setProperty("user", "ingest")
            setProperty("password", "local-only")
            setProperty("connectTimeout", "10")
            setProperty("socketTimeout", "30")
        }
        return DriverManager.getConnection(url, properties)
    }
}
