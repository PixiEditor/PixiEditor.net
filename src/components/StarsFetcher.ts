export async function GetGitHubFormattedStars() {
    let stars = 12345;

    if (!import.meta.env.DEV) {
        const response = await fetch(
            "https://api.github.com/repos/PixiEditor/PixiEditor",
            {
                headers: {
                    Accept: "application/vnd.github+json",
                },
            },
        );

        const repository = response.ok ? await response.json() : null;
        stars = repository?.stargazers_count ?? null;
    }

    return stars?.toLocaleString("en-US") ?? "—";
}