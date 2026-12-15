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

            <div class="flex flex-col">
                {titleLessFeatures.length > 0 && (
                    <div
                        class="grid grid-rows-1 m-1 gap-1 grid-flow-col-dense"
                        style={{
                            "grid-template-columns": `repeat(${titleLessFeatures.length}, minmax(0, 1fr))`
                        }}
                    >
                        {titleLessFeatures.map(ext => (
                            <div class="flex gap-2 h-[64px] bg-neutral-900 p-2 rounded-sm border border-neutral-700 items-center text-sm">
                                <img
                                    src={ext.image}
                                    class="h-[40px] m-auto"
                                    alt="Extension logo"
                                />
                            </div>
                        ))}
                    </div>
                )}

                <FeatureCard
                    items={titleFullFeatures}
                    onFeatureSelect={props.onFeatureSelect}
                />
            </div>

            <div class="flex items-center justify-end px-2 pb-1 text-xs">
                <a href={props.extensionPageLink}>Read more</a>
            </div>
        </div>
    );
}