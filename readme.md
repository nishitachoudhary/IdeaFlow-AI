# IdeaBoard

A full-stack Idea Management application allowing users to view, vote on, and manage ideas. The entire stack is containerized using Docker for easy local deployment.

---

## **Project Overview**

**Architecture:**

* **Frontend:** React with Vite, containerized using Docker + Nginx for production.
* **Backend:** Node.js + Express, exposes REST API endpoints, connects to PostgreSQL.
* **Database:** PostgreSQL, initialized with a table `ideas` and sample data using Docker entrypoint scripts.
* **Networking:** All services communicate over a dedicated Docker bridge network.

This design allows you to run the complete application locally with a single command.

---

## **Features**

* Display ideas sorted by votes.
* Increment votes for ideas.
* Modular frontend and backend, easily extendable.
* Containerized environment for consistency across machines.

---

## **Getting Started**

### **Prerequisites**

* [Docker](https://www.docker.com/get-started) installed.
* [Docker Compose](https://docs.docker.com/compose/install/) installed.

### **Running the Application**

1. Clone the repository:

```bash
git clone <your-repo-url>
cd <repo-directory>
```

2. Build and start the entire stack:

```bash
docker-compose up --build
```

3. Access services:

* Frontend: [http://localhost](http://localhost)
* Backend API: [http://localhost:5000/api](http://localhost:5000/api)
* PostgreSQL: `localhost:5432`, credentials in `.env` / `docker-compose.yml`

4. To stop the application:

```bash
docker-compose down
```

> **Note:** Deleting volumes is required to rerun database initialization scripts.

---

## **API Endpoints**

| Method | Endpoint                | Description                        |
| ------ | ----------------------- | ---------------------------------- |
| GET    | `/api/ideas`            | Retrieve all ideas sorted by votes |
| PATCH  | `/api/ideas/:id/upvote` | Increment votes for a given idea   |

**Example: Get all ideas**

```bash
curl http://localhost:5000/api/ideas
```

**Example: Upvote an idea**

```bash
curl -X PATCH http://localhost:5000/api/ideas/1/upvote
```

---

## **Database Initialization**

The database is automatically initialized via `db/init/init.sql` when the PostgreSQL container is first created.

It contains:

```sql
CREATE TABLE IF NOT EXISTS ideas (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  votes INT DEFAULT 0
);

INSERT INTO ideas (title, description, votes) VALUES
('Idea 1', 'This is the first idea', 10),
('Idea 2', 'This is the second idea', 5),
('Idea 3', 'This is the third idea', 3);
```

> **Important:** If the volume already exists, the initialization script will **not** run. Delete the volume to re-initialize:

```bash
docker-compose down -v
```

---

## **Trade-offs and Notes**

* Using Docker ensures environment parity across machines but adds complexity for local development.
* PostgreSQL initialization only runs on the first container startup, which avoids overwriting production data.
* React Router requires Nginx config to handle client-side routing; make sure `nginx.conf` rewrites all routes to `index.html`.
* API error handling uses a centralized error handler for clean responses.

---

