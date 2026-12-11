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


export interface GitHubProjectItem {
    id: number;
    title: string;
    url: string;
    status: string;
}

interface GitHubApiItem {
    id: number;
    content: {
        title?: string;
        html_url?: string;
        url?: string;
    } | null;
    fields?: {
        name: string;
        value: unknown;
    }[];
}


const mockProject: GitHubProjectItem[] = [
    {
        id: 1,
        title: "Improve brush engine performance",
        url: "https://github.com/PixiEditor/PixiEditor/issues/1",
        status: "In Progress",
    },
    {
        id: 2,
        title: "Add custom keyboard shortcuts",
        url: "https://github.com/PixiEditor/PixiEditor/issues/2",
        status: "Todo",
    },
    {
        id: 3,
        title: "Implement layer grouping",
        url: "https://github.com/PixiEditor/PixiEditor/issues/3",
        status: "Todo",
    },
    {
        id: 4,
        title: "Add SVG export support",
        url: "https://github.com/PixiEditor/PixiEditor/issues/4",
        status: "Done",
    },
    {
        id: 5,
        title: "Improve canvas navigation",
        url: "https://github.com/PixiEditor/PixiEditor/issues/5",
        status: "In Progress",
    },
    {
        id: 6,
        title: "Fix selection transform handles",
        url: "https://github.com/PixiEditor/PixiEditor/issues/6",
        status: "Done",
    },
];


function getFieldValue(item: GitHubApiItem, name: string): string {
    const field = item.fields?.find(
        f => f.name.toLowerCase() === name.toLowerCase()
    );

    if (!field?.value) return "";

    if (typeof field.value === "string")
        return field.value;

    if (typeof field.value === "object") {
       return field.value.name.raw
    }

    return String(field.value);
}

export async function GetGitHubProject(): Promise<GitHubProjectItem[]> {

      if (import.meta.env.DEV)
        return mockProject;

    const base = "https://api.github.com/orgs/PixiEditor/projectsV2/10";
    const headers = {
        Accept: "application/vnd.github+json"
    };

    const fieldsResponse = await fetch(`${base}/fields?per_page=100`, { headers });


    if (!fieldsResponse.ok)
        return [];

    const fields: { id: number; name: string }[] =
        await fieldsResponse.json();

    const statusField = fields.find(
        f => f.name.toLowerCase() === "status"
    );

    if (!statusField)
        return [];

    const params = new URLSearchParams({ per_page: "100" });
    params.append("fields[]", String(statusField.id));

    const items: GitHubApiItem[] = [];
    let url: string | null = `${base}/items?${params}`;

    while (url) {
        const response = await fetch(url, { headers });

        if (!response.ok)
            return [];

        items.push(...await response.json());

        const link = response.headers.get("Link");
        url = link?.match(/<([^>]+)>;\s*rel="next"/)?.[1] ?? null;
    }

    return items
        .filter(item => item.content?.title)
        .map(item => ({
            id: item.id,
            title: item.content!.title!,
            url: item.content!.html_url ?? item.content!.url ??
                "https://github.com/orgs/PixiEditor/projects/10",
            status: getFieldValue(item, "Status"),
        }));
}
