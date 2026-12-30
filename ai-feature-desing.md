# Activity 8: AI Feature Design

## 1. Proposed AI Feature

The Smart Team Task Manager includes a proposed AI feature that helps managers break large tasks into smaller subtasks.

## 2. Input

The user provides:
- Task title
- Task description
- Deadline
- Required outcome

Example input:

"Prepare a presentation about project management by Friday."

## 3. Prompt Design

The AI receives the task information and is asked to suggest a short list of clear, achievable subtasks.

Example prompt:

"You are a task planning assistant. Based on the task title, description, and deadline, suggest 3 to 5 clear subtasks. Return the result as a numbered list. Do not invent missing information."

## 4. Expected Output

For the example task, the AI may suggest:

1. Research the main topic.
2. Organize the presentation outline.
3. Prepare the slides.
4. Review the content.
5. Practice the presentation.

## 5. Output Validation

Before using the suggestions, the application should:
- Check that the output is not empty.
- Limit the number of suggested subtasks.
- Allow the user to review and edit suggestions.
- Require user confirmation before saving subtasks.

## 6. Demonstration Plan

A demonstration can use a sample task and show:
1. The original task information.
2. The prompt sent to the AI.
3. The suggested subtasks.
4. The user reviewing and confirming the suggestions.

## 7. Limitations

AI suggestions may be inaccurate or incomplete. Users should review the results before using them.

The AI feature is a proposed design and is not yet connected to a real AI model.
