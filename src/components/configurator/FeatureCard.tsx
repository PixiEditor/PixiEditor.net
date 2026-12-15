import type { Extension } from "./Extension";

interface Props {
    items: Extension[];
    onFeatureSelect: (feature: Extension) => void;
}

export default function FeatureList(props: Props) {
    return (
        <div class="grid grid-cols-2 gap-1">
            {props.items.map((ext) => (
                <button
                    type="button"
                    class="flex gap-2 h-[64px] bg-neutral-900 p-2 rounded-sm border border-neutral-700 items-center text-sm cursor-pointer"
                    onClick={() => props.onFeatureSelect(ext)}
                >
                    <img
                        src={ext.image}
                        class="h-[40px]"
                        alt="Extension logo"
                    />
                    <span class="mx-auto">{ext.title}</span>
                </button>
            ))}
        </div>
    );
}