import type { ToolsetTool } from "./Extension";
import DefaultToolset from "./DefaultToolset";

interface Props {
    tools?: ToolsetTool[];
}

export default function Toolset(props: Props) {
    return (
        <div class="w-[45px] h-fit shrink-0 rounded-[7.22px] border border-[#3F3F46] bg-[#303030] overflow-hidden flex flex-col items-center">
            <DefaultToolset />
            {
                props.tools ?
                    <div class="rounded-[7.22px] -mt-2">
                        {props.tools?.map((tool) => (
                            <button
                                type="button"
                                title={tool.title}
                                aria-label={tool.title}
                                class={`w-full h-[40px] shrink-0 flex items-center justify-center text-white px-[10px] ${tool.selected ? 'bg-neutral-500' : 'bg-neutral-700'}`}
                            >
                                <img src={tool.icon} alt="tool icon" />
                            </button>
                        ))}
                    </div>
                    : null
            }
        </div>
    );
}