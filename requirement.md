

Social Media App with React Router
Create a social media app where authors can Create, Read, and Edit posts.

Features & Functionalities
Feature	Description
Landing Page	Displays 4 tabs and posts. View Image
Users Page	Lists all users. Clicking on a user displays their posts. Users Page, User Posts
Notifications Page	Clicking "Refresh Notifications" should display notifications. Notifications Page
Create Post	Users can create a new post. Create Post, Select User/Author, Post Added
React to Post	Users can react to posts. Add Reactions
Edit Post	Users can edit an existing post. Click Edit, Edit Post, Post Edited
Selectors
Section	Selector
Create Post	#postAuthor (Select author), #postContent (Content text area)
Posts	.posts-list (Posts container)
Edit Post	.post (Post container), .button (Edit button), #postTitle (Post title), #postContent (Post content)
Notifications	.button (Refresh Notifications button)
Project Setup
1️⃣ Install Node.js (Version 16)
Step	Command	Description
Check Node Version	node -v	Verify installed Node.js version.
Install Node.js v16 (if not installed)	nvm install 16	Download and install Node.js v16.
Use Node.js v16	nvm use 16	Set Node.js v16 as the active version.
2️⃣ Install Dependencies
Step	Command	Description
Add Dependencies	(Add the following to package.json)	Define required libraries.
Install Packages	npm install	Install dependencies from package.json.
3️⃣ Run the Project
Step	Command	Description
▶️ Start Development Server	npm start	Launches the project on http://localhost:8080.
Evaluation Criteria
Criteria	Description
Display App Title and Structure	On initial load (/), the page must show an h1 with the text GenZ, an element with class .App > :nth-child(1), and a container with class .posts-list.
Working Navigation Links	Clicking the Posts link must navigate to /, Users to /users, and Notifications to /notifications. Use anchor (<a>) tags with exact text matching those names.
Add New Post Functionality	Form must have inputs with IDs: #postTitle, #postAuthor (a dropdown), and #postContent. Clicking the submit button must add the post to .posts-list > :nth-child(2).
React to Post Buttons	Each post must display 5 reaction buttons. The first four buttons must increase their counters correctly on multiple clicks. The fifth one must display 0 and not change.
View and Edit Post	.posts-list > :nth-child(2) > .button must navigate to a post details page (URL includes /posts/). Inside .post, clicking the Edit button (.post > .button) must allow editing the #postTitle and #postContent inputs and saving using the last button on the page.
Users Tab Validation	Navigating to /users using [href="/users"] must display a list with exactly 3 <li> items. Clicking on the third <li> > , then the second <li> > , must show a post element with class .post.
Notifications Tab Validation	Navigating to /notifications using [href="/notifications"] must initially show no notification (section.notificationsList > div must not exist). Clicking the button on the page should populate it with notifications (section.notificationsList > div must now exist).
Passes Cypress Tests	The implementation must match the selectors, text, and behaviors exactly as defined in all Cypress tests.
