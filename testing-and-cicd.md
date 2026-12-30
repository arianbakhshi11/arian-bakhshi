# Activity 5: Software Testing and CI/CD

## 1. Test Cases

| Test Case | Input / Action | Expected Result |
|---|---|---|
| 1. Get all tasks | Send GET /tasks | Return status 200 |
| 2. Get one task | Send GET /tasks/1 | Return task data with status 200 |
| 3. Create a task | Send POST /tasks with valid data | Return status 201 |
| 4. Update a task | Send PUT /tasks/1 with valid data | Return status 200 |
| 5. Delete a task | Send DELETE /tasks/1 | Return status 204 |

## 2. CI/CD Pipeline

The CI/CD pipeline contains the following stages:

1. Checkout: Download the source code from GitHub.
2. Build: Build the Docker image.
3. Test: Run the container and check the API response.
4. Report: Mark the workflow as successful or failed.

## 3. Failure Handling

If the Docker image cannot be built, the Build stage fails and later stages do not run.

If the API test fails, the Test stage fails and the workflow is marked as failed.

## 4. Relationship Between Docker and CI/CD

Docker packages the application and its dependencies into an image.

CI/CD automatically builds the image and tests the application after code changes. This helps detect errors early and makes application execution more consistent across environments.
