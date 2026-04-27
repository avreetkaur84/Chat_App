You are a senior frontend engineer. Design and implement a clean, modern, and professional chat application frontend using React.

Tech requirements:

* React (preferably with Vite)
* Functional components with hooks
* Use Tailwind CSS for styling
* Use Axios for API calls
* Use React Router for navigation
* No heavy animation libraries
* Keep UI minimal, responsive, and production-ready

Goal:
The UI should look polished and suitable for a resume project. Focus on clarity, usability, and clean layout rather than flashy animations.

---

Features to implement:

1. Authentication Pages

* Login page
* Signup page
* Clean form UI with validation
* Store JWT token in localStorage
* Redirect to chat dashboard after login

---

2. Main Chat Layout (like WhatsApp Web / Slack style)

Divide screen into 2 sections:

Left Sidebar (30% width):

* List of conversations
* Each item shows:

    * User/group name
    * Last message preview
    * Timestamp
* Search bar at top (UI only is fine initially)

Right Chat Area (70% width):

* Header:

    * Chat name
* Message list:

    * Messages aligned:

        * right (current user)
        * left (other user)
* Input box at bottom:

    * text input
    * send button

---

3. Message Features

* Send message via API
* Display messages from API
* Scrollable chat window
* Basic auto-scroll to latest message

---

4. API Integration

Assume backend APIs:

POST /api/auth/login
POST /api/auth/signup
POST /api/groups/direct
POST /api/messages
GET /api/messages/{groupId}

Use JWT in Authorization header:
Authorization: Bearer <token>

---

5. Folder Structure

Organize code cleanly:

/src
/components
/pages
/services
/hooks
/context
/utils

---

6. State Management

* Use React Context for auth (store user + token)
* Use local state for messages and UI
* Do NOT use Redux (keep it simple)

---

7. UI Design Guidelines

* Use a neutral modern color palette:

    * Primary: #2563eb (blue)
    * Background: #f9fafb (light gray)
    * Sidebar: #ffffff
    * Message sent: #2563eb (blue bubble, white text)
    * Message received: #e5e7eb (gray bubble, dark text)

* Rounded corners (lg)

* Soft shadows

* Clean spacing

* Minimal icons (optional: Heroicons)

---

8. Responsiveness

* Desktop-first
* Basic mobile support (stack layout)

---

9. Code Expectations

* Write complete working components
* Use reusable components:

    * ChatList
    * ChatItem
    * MessageBubble
    * ChatInput
* Keep code readable and modular

---

10. Deliverables

* Full component code
* Example API service layer
* Routing setup
* Basic styling using Tailwind
* Instructions to run project

---

Important:

* Do not overcomplicate UI
* Do not add unnecessary animations
* Focus on clarity, structure, and maintainability
* Write clean, production-quality code
