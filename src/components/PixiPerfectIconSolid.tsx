import "@styles/pixiperfect-icon.css"
import type { PixiPerfectIconName } from "./PixiPerfecticonMeta";
import { iconToUnicode } from "./PixiPerfecticonMeta";

interface Props {
    data: PixiPerfectIconName,
    class?: string,
    ariaRelevant?: boolean,
}

export default function PixiPerfectIconSolid(props: Props)
{
    return (<span class={`pixiperfect-icon ${props.class}`} aria-label={props.data} aria-hidden={!props.ariaRelevant} role="img">{iconToUnicode[props.data]}</span>);
}