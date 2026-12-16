import type { Extension } from "./Extension";

interface Props {
    items: Extension[];
    onFeatureSelect: (feature: Extension) => void;
    gridClass: string;
    gridCols?: string
}

export default function FeatureList(props: Props) {
    return (
        <div class={props.gridClass} style={{"grid-template-columns": props.gridCols}}>
            {props.items.map((ext) => (
                <button
                    type="button"
                    class="flex gap-2 h-[64px] bg-neutral-900 p-2 rounded-sm border border-neutral-700 items-center text-sm cursor-pointer w-full"
                    onClick={() => props.onFeatureSelect(ext)}
                >
                    <img
                        src={ext.image}
                        class={`h-[40px] ${ext.title ? '' : 'mx-auto'}`}
                        alt="Extension logo"
                    />
                    { ext.title
                        ? <span class="mx-auto">{ext.title}</span>
                        : null
                    }
                </button>
            ))}
        </div>
    );
}