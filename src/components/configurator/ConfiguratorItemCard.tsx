import type { Extension } from "./Extension";
import FeatureCard from "./FeatureCard";
import "./ConfiguratorItemCard.scss";

interface Props {
    id: string;
    title: string;
    price: number;
    bundleDiscount: number;
    extensionPageLink: string;
    items: Extension[];
    tabClass?: string;
    onFeatureSelect: (feature: Extension) => void;
}

export default function ConfiguratorItemCard(props: Props) {
    const titleLessFeatures = props.items.filter(x => !x.title);
    const titleFullFeatures = props.items.filter(x => x.title);

    return (
        <div class="grid grid-rows-[28px_1fr_20px] gap-1 bg-neutral-800 rounded-sm">
            <div
                class={`flex items-center justify-between rounded-t-sm px-2 py-1 text-sm ${props.tabClass ?? ""}`}
            >
                <div class="flex gap-2 items-center">
                    <label
                        for={`item-${props.id}`}
                        class="flex items-center gap-2 cursor-pointer"
                    >
                        <span class="checkbox-wrapper">
                            <input id={`item-${props.id}`} type="checkbox" />
                            <span class="checkmark"></span>
                        </span>
                        {props.title}
                    </label>
                </div>

                <span
                    class="price-element shrink-0 text-sm text-neutral-300"
                    data-price-pln={props.price}
                >
                    <span>Loading...</span>
                </span>
            </div>

            <div class="flex flex-col p-1 gap-1">
                {titleLessFeatures.length > 0 && (
                    <FeatureCard
                        items={titleLessFeatures}
                        onFeatureSelect={props.onFeatureSelect} 
                        gridClass="grid grid-rows-1 gap-1 grid-flow-col-dense"
                        gridCols="repeat(${titleLessFeatures.length}, minmax(0, 1fr))"
                        />
                )}

                <FeatureCard
                    items={titleFullFeatures}
                    onFeatureSelect={props.onFeatureSelect}
                    gridClass={`grid grid-cols-${titleFullFeatures.length === 3 ? "3" : "2"} gap-1`}
                />
            </div>

            <div class="flex items-center justify-end px-2 pb-2">
                <a href={props.extensionPageLink} class="text-neutral-300 text-xs font-[400]">Read more</a>
            </div>
        </div>
    );
}