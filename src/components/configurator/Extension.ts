export interface Extension
{
    title?: string | undefined,
    image: string,
    tabs?: TabData[]
}

export interface TabData
{
    title: string,
    contentHtml?: string | undefined,
    mushySays?: string,
    mushyImg?: string
}