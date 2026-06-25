const searchBtn = document.getElementById("searchBtn");
const profileDiv = document.getElementById("profile");
const reposDiv = document.getElementById("repos");
const analyticsDiv = document.getElementById("analytics");

searchBtn.addEventListener("click", fetchProfile);

async function fetchProfile() {
    const username = document
        .getElementById("username")
        .value
        .trim();

    if (!username) {
        alert("Enter username");
        return;
    }

    profileDiv.innerHTML = "";
    reposDiv.innerHTML = "";
    analyticsDiv.innerHTML = "";

    try {
        const userRes = await fetch(
            `https://api.github.com/users/${username}`
        );

        if (!userRes.ok) {
            throw new Error("User not found");
        }

        const user = await userRes.json();

        const repoRes = await fetch(
            `https://api.github.com/users/${username}/repos?per_page=100`
        );

        const repos = await repoRes.json();

        renderProfile(user);
        renderAnalytics(repos);
        renderRepos(repos);

    } catch (error) {
        profileDiv.innerHTML = `
            <h2>User Not Found</h2>
        `;
    }
}

function renderProfile(user) {
    profileDiv.innerHTML = `
        <div class="profile-card">

            <img src="${user.avatar_url}" alt="avatar">

            <h2>${user.name || "N/A"}</h2>

            <p><strong>Username:</strong> ${user.login}</p>

            <p><strong>Bio:</strong> ${user.bio || "N/A"}</p>

            <p><strong>Location:</strong> ${user.location || "N/A"}</p>

            <p><strong>Company:</strong> ${user.company || "N/A"}</p>

            <p><strong>Followers:</strong> ${user.followers}</p>

            <p><strong>Following:</strong> ${user.following}</p>

            <p><strong>Public Repositories:</strong> ${user.public_repos}</p>

            <p>
                <strong>Joined:</strong>
                ${new Date(user.created_at).toLocaleDateString()}
            </p>

            <p>
                <a href="${user.html_url}" target="_blank">
                    Open GitHub Profile
                </a>
            </p>

        </div>
    `;
}

function renderAnalytics(repos) {
    const totalStars = repos.reduce(
        (sum, repo) => sum + repo.stargazers_count,
        0
    );

    const languages = {};

    repos.forEach((repo) => {
        if (repo.language) {
            languages[repo.language] =
                (languages[repo.language] || 0) + 1;
        }
    });

    let languageHTML = "";

    for (const lang in languages) {
        languageHTML += `
            <li>
                ${lang}: ${languages[lang]}
            </li>
        `;
    }

    analyticsDiv.innerHTML = `
        <div class="analytics">

            <h2>Repository Analytics</h2>

            <p>
                <strong>Total Repositories:</strong>
                ${repos.length}
            </p>

            <p>
                <strong>Total Stars:</strong>
                ${totalStars}
            </p>

            <h3>Languages Used</h3>

            <ul class="language-list">
                ${languageHTML}
            </ul>

        </div>
    `;
}

function renderRepos(repos) {

    repos.sort(
        (a, b) =>
            b.stargazers_count -
            a.stargazers_count
    );

    repos.forEach((repo) => {

        reposDiv.innerHTML += `
            <div class="repo">

                <h3>${repo.name}</h3>

                <p>
                    ${repo.description || "No description"}
                </p>

                <p>
                    <strong>Language:</strong>
                    ${repo.language || "N/A"}
                </p>

                <p>
                    <strong>Stars:</strong>
                    ${repo.stargazers_count}
                </p>

                <a
                    href="${repo.html_url}"
                    target="_blank"
                >
                    Open Repository
                </a>

            </div>
        `;
    });
}