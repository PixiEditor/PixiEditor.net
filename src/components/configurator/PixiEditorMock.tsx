import Lucide from "@components/SolidLucide"
import PixiPerfectIcon from "@components/PixiPerfectIconSolid.tsx";

import Picker from "@assets/configurator/mock/picker.png";
import MushyPixel from "@assets/configurator/mushys/mushy-pixel.png";
import type { Extension, TabData, TabOutput } from "./Extension";
import { createEffect, createSignal, onCleanup } from "solid-js";
import "./PixiEditorMock.scss";
import CubemapViewer from "./skybox";
import { render } from "solid-js/web";
import CubeViewer from "./CubeViewer";
import Toolset from "./Toolset";

interface Props {
    selectedFeature: Extension | null
}


export default function PixiEditorMock(props: Props) {
    const [selectedTab, setSelectedTab] = createSignal<TabData | null>(null);
    const [selectedOutput, setSelectedOutput] = createSignal<TabOutput | null>(null);
    const [featurePulse, setFeaturePulse] = createSignal(false);

    const defaultMessage = "PixiEditor is entirely free, however, you can customize it with some extras with the panel to the right. To just download the app, there is a red button in the bottom right corner.";

    const [typedMessage, setTypedMessage] = createSignal("");
    const [isTyping, setIsTyping] = createSignal(false);
    const [profileOpen, setProfileOpen] = createSignal(false);

    createEffect(() => {
        const tab = selectedTab();
        const output = selectedOutput();
        const message = output?.mushySays ?? defaultMessage;

        setTypedMessage("");
        setIsTyping(true);
        setFeaturePulse(false);
        setProfileOpen(tab?.profileBadgeSrc != null)

        let index = 0;

        const interval = window.setInterval(() => {
            index++;
            setTypedMessage(message.slice(0, index));

            if (index >= message.length) {
                clearInterval(interval);
                setIsTyping(false);

                window.setTimeout(() => {
                    setFeaturePulse(true);

                    window.setTimeout(() => {
                        setFeaturePulse(false);
                    }, 850);
                }, 850)
            }
        }, 20);

        onCleanup(() => clearInterval(interval));
    });

    let previousFeature = props.selectedFeature;

    createEffect(() => {
        const feature = props.selectedFeature;

        if (feature === previousFeature) return;

        previousFeature = feature;
        setFeaturePulse(false);

        const frame = requestAnimationFrame(() => {
            setFeaturePulse(true);
        });

        const timeout = window.setTimeout(() => {
            setFeaturePulse(false);
        }, 850);

        onCleanup(() => {
            cancelAnimationFrame(frame);
            clearTimeout(timeout);
        });
    });

    createEffect(() => {
        const tabs = props.selectedFeature?.tabs;
        const tab = tabs?.[0] ?? null;
        setSelectedTab(tab);
        setSelectedOutput(tab?.outputs?.[0] ?? null)
    });

    createEffect(() => {
        const tab = selectedTab();
        const output = selectedOutput();

        if (!tab || !output) return;

        const cubemapContainer = document.querySelector("#cubemap-container");

        if (!cubemapContainer) {
            const cubeContainer = document.querySelector("#cube-container");

            if (!cubeContainer)
                return;

            const dispose = render(
                () => (
                    <CubeViewer
                        class="w-[1100px] h-[1100px]"
                        cubemapSrc={cubeContainer.dataset.cubemap}
                    />
                ),
                cubeContainer
            );

            onCleanup(dispose);
            return;
        }

        const dispose = render(
            () => (
                <CubemapViewer
                    class="w-[1100px] h-[1100px]"
                    cubemapSrc={cubemapContainer.dataset.cubemap}
                />
            ),
            cubemapContainer
        );

        onCleanup(dispose);
    });

    return (
        <div class="bg-[#1a1a1a]">
            <div class="m-12 max-w-[1500px] sticky top-[130px]">
                <div class="relative aspect-[928/645]">
                    <div class="absolute inset-0 bg-[#252525] rounded-xl border border-neutral-700 drop-shadow-black drop-shadow-sm overflow-hidden flex flex-col">
                        <div class="shrink-0 rounded-t-xl bg-[#2d2d30] h-[38px] flex justify-between py-1 px-3 leading-[30px] text-2xl">
                            <div></div>
                            <div class="flex flex-row gap-1">
                                <div class="bg-[#252525] w-[86px] h-full rounded-sm text-center text-pc-accent2">
                                    <PixiPerfectIcon data="play" />
                                </div>
                                <PixiPerfectIcon data="timeline" />
                                <PixiPerfectIcon data="nodes" />
                            </div>
                            <div class="relative">
                                <button
                                    type="button"
                                    class="flex items-center justify-center text-white hover:text-neutral-300 transition-colors cursor-pointer"
                                    onClick={() => setProfileOpen(!profileOpen())}
                                >
                                    <Lucide data="circle-user" />
                                </button>

                                {profileOpen() && (
                                    <div class="absolute right-0 top-full mt-3 z-50 w-[300px] bg-[#252525] border border-neutral-700 rounded-xl shadow-xl p-4 flex flex-col items-center gap-2 text-white">
                                        <img
                                            src={MushyPixel.src}
                                            alt="Mushy"
                                            class="w-[68px] h-[68px] rounded-full object-cover border border-neutral-600"
                                            style={{ "image-rendering": "pixelated" }}
                                        />

                                        <span class="text-lg font-medium">
                                            Hello, Mushy!
                                        </span>

                                        {selectedTab()?.profileBadgeSrc ? <img src={selectedTab()?.profileBadgeSrc} alt="Supporter badge" /> : null}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div class="h-[20px] shrink-0">
                            <div class="flex flex-row gap-1">
                                {props.selectedFeature?.tabs
                                    ? props.selectedFeature.tabs.map((tab) => (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSelectedTab(tab);
                                                setSelectedOutput(tab.outputs?.[0] ?? null);
                                            }}
                                            class={`px-4 py-1 rounded-t-md transition-colors duration-150 ${selectedTab() === tab
                                                ? "bg-pc-pixired text-white"
                                                : "bg-[#252525] text-neutral-400 hover:bg-[#383838] hover:text-white"
                                                } ${featurePulse() ? "feature-pulse" : ""}`}
                                        >
                                            <span>{tab.title}.pixi</span>
                                        </button>
                                    ))
                                    : (
                                        <div class="px-4 py-1 bg-pc-pixired rounded-t-md">
                                            <span>first.pixi</span>
                                        </div>
                                    )
                                }
                            </div>
                            <div class="bg-pc-pixired h-[1px]"></div>
                        </div>


                        <div class="flex-1 min-h-0 grid grid-rows-[minmax(0,1fr)_100px]">
                            <div class="min-h-0 grid grid-cols-[61px_minmax(0,1fr)_250px]">
                                <div class="ml-4 mt-8">
                                    <Toolset tools={props.selectedFeature?.tools} />
                                </div>

                                <div
                                    id="contentContainer"
                                    class={`relative min-h-0 flex items-center justify-center mx-8 mt-8 mb-8 ${selectedOutput()?.contentHtml && !selectedOutput()?.enableBg
                                        ? ""
                                        : "bg-[repeating-conic-gradient(#616161_0%_25%,#353535_0%_50%)] bg-[length:24px_24px]"
                                        } overflow-hidden`}
                                >
                                    {selectedTab()?.outputs && selectedTab()!.outputs.length > 1 && (
                                        <div class="absolute top-2 right-2 z-20 flex rounded-md overflow-hidden border border-neutral-600 bg-[#252525]">
                                            {selectedTab()!.outputs.map((output) => (
                                                <button
                                                    type="button"
                                                    onclick={() => setSelectedOutput(output)}
                                                    class={`px-3 py-1 text-xs transition-colors ${selectedOutput() === output
                                                        ? "bg-[#414141] text-white"
                                                        : "text-neutral-400 hover:bg-[#353535] hover:text-white"
                                                        } ${featurePulse() ? "output-pulse" : ""}`}
                                                >
                                                    {output.title}
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {
                                        selectedOutput()?.contentHtml
                                            ? <div class="arbitrary-container" innerHTML={selectedOutput()!.contentHtml} />
                                            : <p class="text-2xl bg-neutral-800 p-4 rounded-2xl">Select an extension to preview it here</p>
                                    }
                                </div>
                                <div class="flex flex-col justify-start items-center mt-6 gap-3 border-l border-neutral-700 overflow-hidden">
                                    <div innerHTML={selectedTab()?.topLeftElement ?? `<img src='${Picker.src}' alt='Color Picker'/>`}/>

                                    {
                                        Array.from({ length: 3 }).map(() => (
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
                                        ))
                                    }
                                </div>
                            </div>

                            <div class="min-h-0 flex flex-row items-start overflow-hidden">
                                <img
                                    src={selectedTab()?.mushyImg ?? MushyPixel.src}
                                    class={`h-[86px] w-[86px] shrink-0 ${isTyping() ? "mushy-squish" : ""}`}
                                    style={{ "image-rendering": "pixelated" }}
                                    alt="Pixel mushroom called Mushy"
                                />

                                <div class="py-3 px-4 border border-neutral-600 rounded-3xl text-wrap max-w-[60%] overflow-hidden">
                                    <p class="text-sm font-light opacity-60">Mushy Says</p>
                                    <p>
                                        {typedMessage()}
                                        {isTyping() && <span class="mushy-cursor">▌</span>}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
