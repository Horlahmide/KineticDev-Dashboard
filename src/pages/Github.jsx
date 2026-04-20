import React, { useState, useEffect } from "react";
import "./Github.css";

const Github = () => {
  const [username, setUsername] = useState("gaearon");
  const [inputUsername, setInputUsername] = useState("gaearon");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchGithubData = async (targetUsername) => {
    setLoading(true);
    setError(null);
    try {
      const userRes = await fetch(
        `https://api.github.com/users/${targetUsername}`,
      );
      if (!userRes.ok) {
        if (userRes.status === 404) throw new Error("User not found");
        throw new Error("Failed to fetch user data. Check rate limit.");
      }
      const userData = await userRes.json();

      const reposRes = await fetch(
        `https://api.github.com/users/${targetUsername}/repos?sort=updated&per_page=12`,
      );
      const reposData = await reposRes.json();

      setUser(userData);
      setRepos(reposData);
      setUsername(targetUsername);
    } catch (err) {
      setError(err.message);
      setUser(null);
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGithubData(username);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (inputUsername.trim()) {
      fetchGithubData(inputUsername.trim());
    }
  };

  return (
    <div className="page-container">
      <section>
        <div className="flex justify-between items-end mb-4">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight github-title-main">
              GitHub Search
            </h2>
            <p className="font-medium text-muted">
              Inspect developer profiles and repositories.
            </p>
          </div>
        </div>
      </section>

      {/* Search Input */}
      <section className="card-glass github-search-glass">
        <form onSubmit={handleSearch} className="github-search-form">
          <div className="input-wrapper">
            <svg className="input-icon-left" height="24" width="24" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path></svg>
            <input
              type="text"
              className="input-field input-field-icon"
              placeholder="Search GitHub username..."
              value={inputUsername}
              onChange={(e) => setInputUsername(e.target.value)}
            />
          </div>
          <button type="submit" className="kinetic-btn" disabled={loading}>
            Search
          </button>
        </form>
      </section>

      {loading ? (
        <div className="github-loading">
          <span className="material-symbols-outlined github-spinner">
            refresh
          </span>
        </div>
      ) : error ? (
        <div className="card-glass github-error">
          <p className="font-bold flex items-center gap-2">
            <span className="material-symbols-outlined">error</span>
            {error}
          </p>
        </div>
      ) : (
        user && (
          <section className="grid grid-cols-12 gap-6">
            {/* Profile Card */}
            <div className="github-profile-card card-glass flex-col gap-6">
              <img
                src={user.avatar_url}
                alt={user.login}
                className="github-avatar"
              />
              <div>
                <h3 className="text-2xl font-bold flex items-center gap-2">
                  {user.name || user.login}
                  <a
                    href={user.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="github-external-link text-primary"
                  >
                    <span className="material-symbols-outlined github-external-link-icon">
                      open_in_new
                    </span>
                  </a>
                </h3>
                <p className="text-primary github-username">@{user.login}</p>
                <p className="text-sm">{user.bio || "No bio available"}</p>
              </div>

              <div className="flex-col gap-3 github-stats-divider">
                <div className="flex items-center gap-3 text-sm text-muted">
                  <span className="material-symbols-outlined text-primary">
                    group
                  </span>
                  <span className="font-bold">{user.followers}</span> Followers
                </div>
                <div className="flex items-center gap-3 text-sm text-muted">
                  <span className="material-symbols-outlined text-secondary">
                    person_add
                  </span>
                  <span className="font-bold">{user.following}</span> Following
                </div>
              </div>
            </div>

            {/* Repositories */}
            <div className="github-repos-column flex-col gap-4">
              <h3 className="text-xl font-bold flex items-center gap-2 github-repos-heading">
                <span className="material-symbols-outlined text-primary">
                  folder
                </span>
                Public Repositories ({user.public_repos})
              </h3>

              {!repos || repos.length === 0 ? (
                <p className="text-muted">No public repositories found.</p>
              ) : (
                <div className="github-repo-grid">
                  {repos.map((repo) => (
                    <div key={repo.id} className="repo-card">
                      <a
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold text-primary"
                      >
                        {repo.name}
                      </a>
                      <p className="text-xs text-muted github-repo-description">
                        {repo.description || "No description provided."}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted">
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined github-star-icon">
                            star
                          </span>
                          {repo.stargazers_count}
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="material-symbols-outlined github-fork-icon">
                            call_split
                          </span>
                          {repo.forks_count}
                        </div>
                        {repo.language && (
                          <div className="flex items-center gap-1 ml-auto">
                            <div className="github-language-dot"></div>
                            {repo.language}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )
      )}
    </div>
  );
};

export default Github;
