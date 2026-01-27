import { useState, useEffect } from 'react';

export const useGitHub = (username = 'Ilyeshdf') => {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const response = await fetch(
                    `https://api.github.com/users/${username}/repos?sort=updated&per_page=20`
                );

                if (!response.ok) throw new Error('Failed to fetch projects');

                const repos = await response.json();

                // Filter and format projects
                const formattedProjects = repos
                    .filter(repo => !repo.fork && repo.language && !repo.private)
                    .slice(0, 6)
                    .map(repo => ({
                        id: repo.id,
                        name: repo.name,
                        description: repo.description || 'A project showcasing my development skills.',
                        image: `https://opengraph.githubassets.com/1/${username}/${repo.name}`,
                        liveUrl: repo.homepage || repo.html_url,
                        sourceUrl: repo.html_url,
                        stars: repo.stargazers_count,
                        language: repo.language,
                        topics: repo.topics || [],
                    }));

                setProjects(formattedProjects);
                setError(null);
            } catch (err) {
                setError(err.message);
                setProjects([]);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, [username]);

    return { projects, loading, error };
};
