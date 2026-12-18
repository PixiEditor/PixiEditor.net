import type { JSX } from "solid-js";

export interface Extension {
    title?: string;
    image: string;
    tools?: ToolsetTool[];
    tabs?: TabData[];
}

export interface TabData
{
    title?: string,
    outputs: TabOutput[],
    mushyImg?: string,
    profileBadgeSrc?: string,
    topLeftElement?: string
}

export interface TabOutput
{
    title: string,
    contentHtml?: string | undefined,
    mushySays?: string,
    enableBg?: boolean
}


export interface ToolsetTool {
    title: string;
    icon: string,
    selected?: boolean
}
