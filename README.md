# Zoo Management System

A microservices-based application for managing zoo animal information, user access, and specimen records.

## Prerequisites

Before you start:

*   [Java 15+](https://www.oracle.com/java/technologies/downloads/) or higher
*   [Maven 3.6+](https://maven.apache.org/download.cgi) or higher
*   [MySQL 8.0+](https://dev.mysql.com/downloads/mysql/)

## Setup Instructions
### Step 1: Database setup
Create three databases in your MySQL instance:
- `zoo_users` - For user management
- `zoo_animals` - For animal records
- `zoo_specimens` - For specimen information

### Step 2: Configure application properties
Update the `application.properties` files in each microservice (users-service, animals-service, specimens-service) to connect to the correct databases using appropriate credentials (e.g., root/password).

### Step 3: Start services
1. **Users Service** (port 8082) - Base URL: `http://localhost:8082`
   - Build with `mvn clean install` in the root directory
   - Run with `java -jar target/users-service-0.0.1-SNAPSHOT.jar`
   - Creates default users with roles: EMPLOYEE, MANAGER, ADMIN
     * Employee: employee/pass
     * Manager: manager/pass
     * Admin: admin/adminpass

2. **Animals Service** (port 8081) - Base URL: `http://localhost:8081`
   - Build with `mvn clean install`
   - Run with `java -jar target/animals-service-0.0.1-SNAPSHOT.jar`

3. **Specimens Service** (port 8083) - Base URL: `http://localhost:8083`
   - Build with `mvn clean install`
   - Run with `java -jar target/specimens-service-0.0.1-SNAPSHOT.jar`

4. **Export Service** (port 8085) - Base URL: `http://localhost:8085`
   - Build with `mvn clean install`
   - Run with `java -jar target/export-service-0.0.1-SNAPSHOT.jar`

### Step 4: Verify setup
Once all services are running, verify that you can access them through your browser or using tools like Postman.

## API Documentation

### Users Service (port 8082) - Base URL: `http://localhost:8082`
Controllers package: `com.zoo.userservice.controller`
* **GET /users** - Retrieve all users (admin only)
  * Response: HTTP 200 OK with a list of User objects
* **GET /users/{id}** - Get user by ID (requires appropriate permissions)
  * Response: HTTP 200 OK with the requested User object
* **POST /users** - Create a new user (admin only)
  * Request body: UserDto (containing username, password, email, etc.)
  * Example request: `http://localhost:8082/users` with admin authorization and payload containing user details
  * Response: HTTP 201 Created with the created User object
* **PUT /users/{id}** - Update an existing user by ID (requires appropriate permissions)
  * Request body: UserDto with updated information
  * Example request: `http://localhost:8082/users/1` with appropriate authorization and payload containing updated details
  * Response: HTTP 200 OK with the updated User object
* **DELETE /users/{id}** - Delete a user by ID (admin only)
  * Example request: `http://localhost:8082/users/1` with admin authorization
  * Response: HTTP 204 No Content upon successful deletion

### Animals Service (port 8081) - Base URL: `http://localhost:8081`
Controllers package: `com.zoo.animalservice.controller`
* **GET /animals** - Retrieve all animals
  * Response: HTTP 200 OK with a list of Animal objects
* **GET /animals/{id}** - Get animal by ID
  * Response: HTTP 200 OK with the requested Animal object
* **POST /animals** - Add a new animal (requires admin)
  * Request body: AnimalDto with animal details
  * Example request: `http://localhost:8081/animals` with admin authorization and payload containing animal information
  * Response: HTTP 201 Created with the created Animal object

### Specimens Service (port 8083) - Base URL: `http://localhost:8083`
Controllers package: `com.zoo.specimenservice.controller`
* **GET /specimens** - Retrieve all specimens
  * Response: HTTP 200 OK with a list of Specimen objects
* **POST /specimens** - Create a new specimen
  * Request body: SpecimenDto with specimen details
  * Example request: `http://localhost:8083/specimens` with appropriate authorization and payload containing specimen information
  * Response: HTTP 201 Created with the created Specimen object

### Export Service (port 8085) - Base URL: `http://localhost:8085`
Controllers package: `com.zoo.exportservice.controller`
* **GET /export/animals/csv** - Export animals to CSV format
  * Response: HTTP 200 OK with a CSV file containing animal data
* **GET /export/animals/json** - Export animals to JSON format
  * Response: HTTP 200 OK with a JSON file containing animal data
* **GET /export/animals/xml** - Export animals to XML format
  * Response: HTTP 200 OK with an XML file containing animal data
* **GET /export/users** - Export users to CSV format
  * Response: HTTP 200 OK with a CSV file containing user data

## Additional Information
- The application uses JWT for authentication and authorization
