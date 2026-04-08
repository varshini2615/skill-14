# How to Import & Run in Eclipse

## Prerequisites

Install the following before opening Eclipse:

| Tool | Version | Download |
|------|---------|----------|
| Eclipse IDE for Enterprise Java | 2023-09 or later | https://www.eclipse.org/downloads/ |
| Java JDK | 17 or later | https://adoptium.net/ |
| Node.js | 18 or later | https://nodejs.org/ |
| Spring Tools 4 (STS4) plugin | Latest | Eclipse Marketplace |

---

## Step 1 — Install Spring Tools 4 in Eclipse

1. Open Eclipse
2. Go to **Help → Eclipse Marketplace**
3. Search for **Spring Tools 4**
4. Click **Install** and restart Eclipse

---

## Step 2 — Import the Backend (Spring Boot)

1. Open Eclipse
2. Go to **File → Import**
3. Select **Maven → Existing Maven Projects** → click **Next**
4. Click **Browse** and select the `backend/` folder
5. Make sure `pom.xml` is checked → click **Finish**
6. Wait for Maven to download all dependencies (bottom-right progress bar)

---

## Step 3 — Configure Java 17

1. Right-click the project → **Properties**
2. Go to **Java Build Path → Libraries**
3. If JRE System Library is not Java 17:
   - Select it → **Edit**
   - Choose **Workspace default JRE** or pick Java 17 explicitly
4. Click **Apply and Close**

---

## Step 4 — Run the Spring Boot Application

### Option A — Using Spring Boot Dashboard (recommended with STS4)
1. Open **Spring Boot Dashboard** (bottom panel or **Window → Show View → Other → Spring → Spring Boot Dashboard**)
2. Find `auth-backend` in the list
3. Click the ▶ **Start** button

### Option B — Run As Java Application
1. Open `src/main/java/com/auth/app/AuthApplication.java`
2. Right-click → **Run As → Spring Boot App**
   *(or Run As → Java Application if STS4 is not installed)*

### Option C — Maven Run Configuration
1. Right-click the project → **Run As → Maven build...**
2. In the **Goals** field type: `spring-boot:run`
3. Click **Run**

✅ Backend starts at: `http://localhost:8080`

---

## Step 5 — Verify Backend is Running

Open your browser and visit:

- **H2 Console**: http://localhost:8080/h2-console
  - JDBC URL: `jdbc:h2:mem:authdb`
  - Username: `sa`
  - Password: *(leave empty)*

---

## Step 6 — Run the Frontend (React)

Open a terminal (not inside Eclipse — use your system terminal or Eclipse's built-in terminal):

```bash
cd frontend
npm install
npm start
```

React app opens at: http://localhost:3000

### Using Eclipse's Built-in Terminal
1. Go to **Window → Show View → Terminal**
2. Click the **+** icon → **Local Terminal**
3. Navigate to the `frontend/` folder and run the commands above

---

## Step 7 — Test the Application

| URL | Description |
|-----|-------------|
| http://localhost:3000/register | Create a new account |
| http://localhost:3000/login | Sign in |
| http://localhost:3000/home | Home dashboard (protected) |
| http://localhost:3000/profile | User profile (protected) |

---

## Switching from H2 to MySQL

1. Open `src/main/resources/application.properties`
2. Comment out the H2 block
3. Uncomment and fill in the MySQL block:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/authdb?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.database-platform=org.hibernate.dialect.MySQLDialect
```

4. Make sure MySQL is running and restart the Spring Boot app

---

## Common Eclipse Issues & Fixes

| Problem | Fix |
|---------|-----|
| "Maven dependencies not resolved" | Right-click project → **Maven → Update Project** (Alt+F5) |
| Red errors after import | Project → **Clean**, then **Maven → Update Project** |
| Port 8080 already in use | Change `server.port=8081` in `application.properties` |
| Java version mismatch | Check **Project Properties → Java Build Path** — must be Java 17 |
| Lombok not working | Install Lombok for Eclipse: run `lombok.jar` and point it to your Eclipse install |

---

## Installing Lombok in Eclipse (Required)

Lombok is used for `@Data`, `@NoArgsConstructor` annotations.

1. Maven will download `lombok.jar` to your local repository
   (usually `~/.m2/repository/org/projectlombok/lombok/`)
2. Run the jar: `java -jar lombok-1.18.x.jar`
3. The Lombok installer opens — point it to your Eclipse executable
4. Click **Install/Update** → Restart Eclipse
5. Then do **Maven → Update Project** on the backend project
