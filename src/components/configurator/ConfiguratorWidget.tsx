import PixiEditorMock from "@components/configurator/PixiEditorMock";
import ConfiguratorItemCard from "@components/configurator/ConfiguratorItemCard";
import { createSignal, onMount } from "solid-js";
import type { Extension } from "./Extension";
import { ExtensionDisplayMap } from "./ConfiguratorContents";
import PlatformSelection from "src/pages/_download/PlatformSelection";
import { updatePrices } from "../../utils/price-updater"

interface Props {
    extensions: any,
    downloadAssets: any,
    microsoftLogo: any,
    appleLogo : any
}

const [selectedFeature, setSelectedFeature] = createSignal<Extension | null>(null);

const handleFeatureSelect = (feature: Extension) => {
    setSelectedFeature(feature);
};

const getBundlePrice = (item, extensionsMap) => {
    const itemsPrice = item.IncludedExtensions.reduce((total, bundleItem) => {
        const extension = extensionsMap.get(bundleItem);

        return total + (extension?.data.Price ?? 0);
    }, 0);

    return itemsPrice * (1 - item.PercentageDiscount / 100);
};

export default function ConfiguratorWidget(props: Props) {

    onMount(async () => {
        await updatePrices();
    });
 
    const toolExtensions = [
        "PixiLabs.AdvancedPixelArt",
        "PixiEditor.SprayTool",
        "PixiEditor.TokenBeam",
    ];

    const workspaceExtensions = [
        "PixiLabs.SkyboxWorkspaces",
        "PixiLabs.BasicTexturingWorkspaces",
        "PixiLabs.NormalMapWorkspace",
    ];

    const pixiPacks = props.extensions.filter((x) =>
        x.data.Id.startsWith("PixiLabs.Supporter26Tier"),
    );
    const bundles = props.extensions.filter((x) => x.data.IsBundle);
    const tools = props.extensions
        .filter((x) => toolExtensions.includes(x.data.Id))
        .toSorted((a, b) => (b.data.Price ?? 0) - (a.data.Price ?? 0));
    const workspaces = props.extensions
        .filter((x) => workspaceExtensions.includes(x.data.Id))
        .toSorted((a, b) => (b.data.Price ?? 0) - (a.data.Price ?? 0));


const extensionsById = new Map(
    props.extensions.map((extension) => [extension.data.Id, extension]),
);

const displayData = ExtensionDisplayMap;

function extensionIdsToExtensionData(
    packId: string,
    ids: string[] | undefined,
) {
    if (!ids) return [];

    const extras = displayData.get(packId);
    if (extras) {
        return extras.features;
    }

    return [];
}

function getTabClass(packId: string) {
    const extras = displayData.get(packId);
    if (extras) {
        return extras.tabBackgroundClass ?? "bg-neutral-700";
    }

    return "bg-neutral-700";
}

    return (
        <>
            <div class="grid grid-cols-[2fr_1fr]">
                <PixiEditorMock selectedFeature={selectedFeature()}/>
                <div class="bg-[#111] p-6 text-neutral-100 text-xl">
                    <h2>Extend PixiEditor to your needs</h2>
                    <hr />
                    <div class="flex flex-col gap-3 my-3">
                        Pixi Pack 2026
                        {pixiPacks.map((pack) => (
                            <ConfiguratorItemCard
                                onFeatureSelect={handleFeatureSelect}
                                id={pack.data.Id}
                                title={pack.data.Name}
                                price={pack.data.Price ?? 0}
                                bundleDiscount={
                                    pack.data.PercentageDiscount ?? 0
                                }
                                tabClass={getTabClass(pack.data.Id)}
                                extensionPageLink=""
                                items={extensionIdsToExtensionData(
                                    pack.data.Id,
                                    pack.data.IncludedExtensions,
                                ).filter(
                                    (x) => !x.title?.endsWith("PixiPack 26"),
                                )}
                            />
                        ))}
                        <hr />
                        Bundles
                        {bundles.map((pack) => (
                            <ConfiguratorItemCard
                                id={pack.data.Id}
                                title={pack.data.Name}
                                price={getBundlePrice(
                                    pack.data,
                                    extensionsById,
                                )}
                                tabClass={getTabClass(pack.data.Id)}
                                bundleDiscount={
                                    pack.data.PercentageDiscount ?? 0
                                }
                                extensionPageLink=""
                                items={extensionIdsToExtensionData(
                                    pack.data.Id,
                                    pack.data.IncludedExtensions,
                                )}
                            />
                        ))}
                        <hr />
                        Tools
                        <div class="flex flex-wrap gap-3">
                            {tools.map((pack) => (
                                <div
                                    class:list={[
                                        extensionIdsToExtensionData(
                                            pack.data.Id,
                                            pack.data.IncludedExtensions,
                                        ).length > 1
                                            ? "w-full"
                                            : "flex-1",
                                    ]}
                                >
                                    <ConfiguratorItemCard
                                        id={pack.data.Id}
                                        title={pack.data.Name}
                                        price={pack.data.Price ?? 0}
                                        tabClass={getTabClass(pack.data.Id)}
                                        bundleDiscount={
                                            pack.data.PercentageDiscount ?? 0
                                        }
                                        extensionPageLink=""
                                        items={extensionIdsToExtensionData(
                                            pack.data.Id,
                                            pack.data.IncludedExtensions,
                                        )}
                                    />
                                </div>
                            ))}
                        </div>
                        <hr />
                        Workspaces
                        {workspaces.map((pack) => (
                            <div>
                                <ConfiguratorItemCard
                                    id={pack.data.Id}
                                    title={pack.data.Name}
                                    price={pack.data.Price ?? 0}
                                    tabClass={getTabClass(pack.data.Id)}
                                    bundleDiscount={
                                        pack.data.PercentageDiscount ?? 0
                                    }
                                    extensionPageLink=""
                                    items={extensionIdsToExtensionData(
                                        pack.data.Id,
                                        pack.data.IncludedExtensions,
                                    )}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div class="w-full h-[55px] items-center bg-[#111] border-t-1 border-neutral-700 bottom-0 sticky justify-between flex px-6">
                <div class="px-button-grey">Login to preview owned extensions</div>
                <div class="mt-2">
                <PlatformSelection client:load data-links={props.downloadAssets}
                    fullInfo={false}
                    horizontal
                    bottomAnchor
                    microsoftLogo={props.microsoftLogo}
                    appleLogo={props.appleLogo}
                    linuxLogo={null} />
                </div>
            </div>
        </>
    );
}