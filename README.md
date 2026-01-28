# Student Task Manager – Full Stack Web Application

## 1. Project Title & Goal
Student Task Manager is a simple full-stack web application that allows users to add and view tasks using a Spring Boot backend and a JavaScript-based frontend.

## 2. Setup Instructions

### Prerequisites
- Java 21 or compatible
- IntelliJ IDEA
- Maven (comes bundled with IntelliJ)
- Any modern web browser

### Backend Dependencies
The project uses the following Spring Boot dependency:
- spring-boot-starter-web (for building REST APIs)

All required dependencies are already defined in the `pom.xml` file.  
No additional dependency installation is required.

### Steps to Run the Project

1. Open the project in **IntelliJ IDEA**.

2. Let Maven download dependencies automatically  
   (This happens on first project load. Internet connection required.)

3. Run the Spring Boot application:
   - Open `TaskmanagerApplication.java`
   - Click the **Run** button
     
4. Open the application in a web browser:
   http://localhost:8080/index.html

5. Add tasks using the UI:

- Type a task in the input box
- Click Add Task
- Tasks will appear below without page refresh

6. (Verification) Check backend API output:
   http://localhost:8080/tasks

## 3. The Logic (How I Thought)

### Why did I choose this approach?
- I chose Spring Boot to build a simple REST API because it provides a clean and structured way to handle backend logic.
- I used HTML and CSS to design a simple and user-friendly interface.
- I used JavaScript to handle user actions and communicate with the backend using HTTP requests.
- The application works as a Single Page Application (SPA), where tasks are added dynamically without refreshing the page.

### What was the hardest bug I faced, and how did I fix it?
- The hardest issue I faced was a JSON mapping error while sending data from the frontend to the backend.
- This happened because primitive data types were used in the Java model.
- I fixed this issue by using wrapper classes (`Integer`) instead of primitive types, which resolved the JSON deserialization problem.

## 4. Output Screenshots
- Screenshot of the webpage showing **three tasks added dynamically** without refreshing the page.
<img width="1917" height="962" alt="image" src="https://github.com/user-attachments/assets/235df071-226d-43ce-823f-bbe9f2d7fe30" />

-  Screenshot of `http://localhost:8080/tasks` showing task data returned from the backend API.
<img width="1918" height="347" alt="image" src="https://github.com/user-attachments/assets/95d2690b-a5d5-4406-8f23-493461be3312" />

## 5. Future Improvements
If I had two more days, I would:
- Add delete and update task functionality
- Store tasks using a database such as SQLite or MySQL
- Add better input validation and error handling
