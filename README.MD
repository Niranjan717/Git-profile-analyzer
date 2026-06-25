# GitHub Profile Analyzer

A simple web application that analyzes any public GitHub profile using the GitHub REST API. Enter a GitHub username to view profile information, repository statistics, language usage, and repositories sorted by popularity.

---

## Features

* Search any public GitHub profile
* Display user profile information

  * Avatar
  * Name
  * Username
  * Bio
  * Location
  * Company
  * Followers & Following
  * Public Repository Count
  * Account Creation Date
* Repository analytics

  * Total repositories
  * Total stars received
  * Programming languages used
* Display all repositories sorted by star count
* Direct links to GitHub profile and repositories
* Handles invalid usernames gracefully

---

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* GitHub REST API

---

## Project Structure

```
GitHub-Profile-Analyzer/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How It Works

1. Enter a GitHub username.
2. The application fetches the user's profile using the GitHub API.
3. It retrieves up to 100 public repositories.
4. Repository statistics are calculated, including:

   * Total repositories
   * Total stars
   * Programming language distribution
5. Repositories are sorted by star count and displayed.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/your-username/github-profile-analyzer.git
```

Navigate to the project folder:

```bash
cd github-profile-analyzer
```

Open `index.html` in your browser.

No installation or dependencies are required.

---

## API Used

GitHub REST API

Endpoints used:

* `https://api.github.com/users/{username}`
* `https://api.github.com/users/{username}/repos?per_page=100`

---

## Future Improvements

* Search using the Enter key
* Repository filtering by language
* Search repository by name
* Pagination for users with more than 100 repositories
* Charts for language usage
* Dark/Light theme
* Repository contribution statistics
* Responsive mobile improvements

---

## License

This project is open source and available under the MIT License.
