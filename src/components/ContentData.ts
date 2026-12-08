import ProdecuralArt from "@assets/cards/procedural-art.png";
import NonDestructiveEditing from "@assets/cards/non-destructive-editing.png";
import BrushEngine from "@assets/cards/brush-engine.png";
import Workspaces from "@assets/cards/workspace.png";
import Toolsets from "@assets/cards/toolsets.png";
import Components from "@assets/cards/components.png";
import Svg from "@assets/cards/svg.png";
export interface ContentData {
  label: string;
  text: string;
  actionText: string,
  actionLink: string,
  image: ImageMetadata,
  color: string,
  solidBorderColor?: string,
  solid?: boolean
}

"border-pc-procedural-orange/30" // Mark for tailwind to generate, DO NOT REMOVE
"border-pc-raster-green/30" // Mark for tailwind to generate, DO NOT REMOVE
"border-pc-animation-pink/30" // Mark for tailwind to generate, DO NOT REMOVE
"border-pc-pixel-blue/30" // Mark for tailwind to generate, DO NOT REMOVE
"border-pc-vector-purple/30" // Mark for tailwind to generate, DO NOT REMOVE
"border-pc-procedural-orange/30" // Mark for tailwind to generate, DO NOT REMOVE
"border-pc-drawing-yellow/30" // Mark for tailwind to generate, DO NOT REMOVE
"bg-pc-procedural-orange/5" // Mark for tailwind to generate, DO NOT REMOVE
"bg-pc-raster-green/5" // Mark for tailwind to generate, DO NOT REMOVE
"bg-pc-animation-pink/5" // Mark for tailwind to generate, DO NOT REMOVE
"bg-pc-pixel-blue/5" // Mark for tailwind to generate, DO NOT REMOVE
"bg-pc-vector-purple/5" // Mark for tailwind to generate, DO NOT REMOVE
"bg-pc-procedural-orange/5" // Mark for tailwind to generate, DO NOT REMOVE
"bg-pc-drawing-yellow/5" // Mark for tailwind to generate, DO NOT REMOVE
"border-neutral-900/30" // Mark for tailwind to generate, DO NOT REMOVE
"bg-neutral-900/5" // Mark for tailwind to generate, DO NOT REMOVE

export const FeaturesContent: Array<ContentData> = [
    {
        label: "Procedural Art",
        text: "Connect nodes to compose images. Use pre-built effects or write your own shaders, and generate patterns, terrain, textures or abstract art from rules instead of brushstrokes.",
        actionText: "Read more",
        actionLink: "",
        image: ProdecuralArt,
        color: "pc-procedural-orange" 
    },
    {
        label: "Animations",
        text: "Frame-by-frame animation lives on a timeline inside the editor. Because it shares layers with everything else, you can animate a sprite, a vector shape and a procedural effect in one scene.",
        actionText: "Read more",
        actionLink: "",
        image: ProdecuralArt,
        color: "pc-animation-pink" 
    },
    {
        label: "Pixel Art",
        text: "You get a dedicated toolset and advanced palette management. Pixel-perfect pen mode removes the stray corner pixels that make hand-drawn lines look rough.",
        actionText: "Read more",
        actionLink: "",
        image: ProdecuralArt,
        color: "pc-pixel-blue" 
    },
    {
        label: "Painting",
        text: "Our Brush Engine is node-based. You can use the built-in brushes as they are, tweak them, or build your own. A brush can sample layers, run custom shaders and react to pen input.",
        actionText: "Read more",
        actionLink: "",
        image: ProdecuralArt,
        color: "pc-drawing-yellow" 
    },
    {
        label: "Image Editing",
        text: "Select, delete, clip, resize, paint. The raster tools are what you’d expect, and the interface is familiar enough that people coming from other editors tend to feel at home quickly. ",
        actionText: "Read more",
        actionLink: "",
        image: ProdecuralArt,
        color: "pc-raster-green" 
    },
    {
        label: "Vector",
        text: "Vectors sit in the same document as your raster layers, so you can outline pixel art with clean vector shapes, or drop a vector logo onto a photo.",
        actionText: "Read more",
        actionLink: "",
        image: ProdecuralArt,
        color: "pc-vector-purple" 
    }
]

export const DetailsThatMatterContent: Array<ContentData> = [
    {
        label: "Non-destructive editing",
        text: "Change your mind at any point, without redoing your work. Every layer, effect and shape in PixiEditor is a node, and nodes stay connected instead of being flattened into the image. Swap a color or replace a shape, and everything downstream updates.",
        actionText: "What are nodes?",
        actionLink: "",
        image: NonDestructiveEditing,
        color: "neutral-900",
        solid: true,
        solidBorderColor: "neutral-800"
    },
    {
        label: "Advanced Brush Engine",
        text: "Stop settling for what the brush picker gives you. Build a brush that reacts to pen pressure, pulls color from another layer or runs a custom shader. Start from one of many built-in brushes, then save yours and use it like any other tool.",
        actionText: "How to build a brush?",
        actionLink: "",
        image: BrushEngine,
        color: "neutral-900" ,
        solid: true,
        solidBorderColor: "neutral-800"
    },
    {
        label: "Custom workspaces",
        text: "Checking your work usually means exporting, opening another app and coming back to fix it. A custom workspace gives you extra viewports on the same document, so you can watch a live tiled texture or a shaded normal map update as you paint.",
        actionText: "How to build a workspace?",
        actionLink: "",
        image: Workspaces,
        color: "neutral-900",
        solid: true,
        solidBorderColor: "neutral-800"
    },
    {
        label: "Customizable toolsets",
        text: "Your tools should match your workflow, not the other way around. Group your favorites into your own toolset, override the built-in ones, or turn any brush into a brand-new tool. Our Gradient tool is built entirely in the Node Graph.",
        actionText: "How to build a toolset?",
        actionLink: "",
        image: Toolsets,
        color: "neutral-900",
        solid: true,
        solidBorderColor: "neutral-800"
    },
    {
        label: "Reusable components",
        text: "Embed another file as a Smart Layer and it stays live. Edit the source once and every copy updates. With Blackboard, you can expose values as inputs, like a “Text” field on an animation template, and reuse the file without ever opening the graph underneath.",
        actionText: "How Smart Layers work?",
        actionLink: "",
        image: Components,
        color: "neutral-900",
        solid: true,
        solidBorderColor: "neutral-800"
    },
    {
        label: "SVG that speaks nodes",
        text: "Open an SVG with filters like drop shadow or Gaussian blur, and they arrive as editable nodes in your Node Graph. We skip what a graphics editor doesn’t need, like embedded JavaScript, and focus on rendering the rest accurately. In some cases, more accurately than the big apps.",
        actionText: "Read more about SVG import",
        actionLink: "",
        image: Svg,
        color: "neutral-900",
        solid: true,
        solidBorderColor: "neutral-800"
    }
]