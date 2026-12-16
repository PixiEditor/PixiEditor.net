import Lucide from "@components/SolidLucide"
import PixiPerfectIcon from "@components/PixiPerfectIconSolid.tsx";

import ToolSet from "@assets/configurator/mock/ToolSet.svg";
import Picker from "@assets/configurator/mock/picker.png";
import MushyPixel from "@assets/configurator/mushys/mushy-pixel.png";
import type { Extension, TabData } from "./Extension";
import { createEffect, createSignal } from "solid-js";
import "./PixiEditorMock.scss";

interface Props{
    selectedFeature: Extension | null
}

const [selectedTab, setSelectedTab] = createSignal<TabData | null>(null);

export default function PixiEditorMock(props: Props) {

     createEffect(() => {
        const tabs = props.selectedFeature?.tabs;
        setSelectedTab(tabs?.[0] ?? null);
    });

    return (
        <div class="bg-[#1a1a1a]">
            <div class="bg-[#252525] max-w-[1500px] rounded-xl aspect-[928/645] m-12 drop-shadow-black drop-shadow-sm border-1 border-neutral-700 sticky top-[130px]">
                <div class="rounded-t-xl bg-[#2d2d30] h-[38px] flex justify-between py-1 px-3 leading-[30px] text-2xl">
                    <div></div>
                    <div class="flex flex-row gap-1">
                        <div class="bg-[#252525] w-[86px] h-full rounded-sm text-center text-pc-accent2">
                            <PixiPerfectIcon data="play" />
                        </div>
                        <PixiPerfectIcon data="timeline" />
                        <PixiPerfectIcon data="nodes" />
                    </div>
                    <div>
                        <Lucide data="circle-user" />
                    </div>
                </div>
                <div class="h-[20px]">
                    <div class="flex flex-row gap-1">
                        {
                            props.selectedFeature?.tabs ?
                            props.selectedFeature.tabs.map(tab => (
                                <div onclick={() => setSelectedTab(tab)} class="px-4 py-1 bg-pc-pixired rounded-t-md">
                                    <span>{tab.title}.pixi</span>
                                </div>
                            ))
                            :
                            <div class="px-4 py-1 bg-pc-pixired rounded-t-md">
                                <span>first.pixi</span>
                            </div>
                        }
                    </div>
                    <div class="bg-pc-pixired h-[1px]"></div>
                </div>
                <div class="grid grid-rows-[1fr_100px] h-full">
                    <div class="grid grid-cols-[61px_1fr_250px] h-full">
                        <div class="ml-4 mt-4">
                            <img src={ToolSet.src} alt="Toolset panel" />
                        </div>
                        <div class="items-center justify-center mx-8 mt-8 mr-8 mb-8 flex bg-[repeating-conic-gradient(#292929_0%_25%,#313131_0%_50%)] bg-[length:24px_24px]">
                            {
                                selectedTab()
                                ? <div class="max-w-[870px]" innerHTML={selectedTab()!.contentHtml}/>
                                : <p class="text-2xl">Select an extension to preview it here</p>
                            }
                        </div>
                        <div class="flex flex-col justify-start items-center mt-6 gap-3 border-l-1 border-neutral-700">
                            <img src={Picker.src} alt="Color Picker" />
                            <div class="flex flex-col gap-2 w-full bg-[#222] py-3 pl-3 pr-6">
                                <div class="flex justify-between items-center w-1/2">
                                    <Lucide data="eye" />
                                    <div class="w-[32px] h-[32px] bg-[#525252]" />
                                    <div class="w-1/2">
                                        <div class="bg-[#525252] h-[12px] w-full" />
                                        <div class="bg-[#525252] mt-[5px] h-[6px] w-1/2" />
                                    </div>
                                </div>
                            </div>
                            <div class="flex flex-col gap-2 w-full bg-[#222] py-3 pl-3 pr-6">
                                <div class="flex justify-between items-center w-1/2">
                                    <Lucide data="eye" />
                                    <div class="w-[32px] h-[32px] bg-[#525252]" />
                                    <div class="w-1/2">
                                        <div class="bg-[#525252] h-[12px] w-full" />
                                        <div class="bg-[#525252] mt-[5px] h-[6px] w-1/2" />
                                    </div>
                                </div>
                            </div>
                            <div class="flex flex-col gap-2 w-full bg-[#222] py-3 pl-3 pr-6">
                                <div class="flex justify-between items-center w-1/2">
                                    <Lucide data="eye" />
                                    <div class="w-[32px] h-[32px] bg-[#525252]" />
                                    <div class="w-1/2">
                                        <div class="bg-[#525252] h-[12px] w-full" />
                                        <div class="bg-[#525252] mt-[5px] h-[6px] w-1/2" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="flex flex-row items-start mb-8">
                        <img
                            src={selectedTab()?.mushyImg ?? MushyPixel.src}
                            class="h-[86px] w-[86px]"
                            style={{ "image-rendering": "pixelated" }}
                            alt="Pixel mushroom called Mushy"
                        />
                        <div class="py-3 px-4 border-1 border-neutral-600 rounded-3xl text-wrap max-w-[60%]">
                            <p class="text-sm font-light opacity-60">Mushy Says</p>
                            <p>
                                {selectedTab()?.mushySays ?? "PixiEditor is entirely free, however, you can customize it with some extras with the panel to the right. To just download the app, there is a red button in the bottom right corner."}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
