import type { Extension } from "./Extension";
import Paper from "@assets/configurator/paper.svg";
import Support from "@assets/configurator/support.svg";
import Brushes from "@assets/configurator/brushes.svg";
import Reusable from "@assets/configurator/reusable.svg";
import PixelArtTools from "@assets/configurator/pixel_art.svg";
import Skybox360 from "@assets/configurator/skybox360.svg";
import SkyboxCubemap from "@assets/configurator/skybox-cubemap.svg";
import SkyboxEqui from "@assets/configurator/skybox-equi.svg";
import NormalMap from "@assets/configurator/normal-map.svg";
import Tile from "@assets/configurator/tile.svg";
import Cube from "@assets/configurator/cube.svg";
import DitheringTool from "@assets/configurator/dither-tool.svg";
import DitheredGradient from "@assets/configurator/dither-gradient.svg";
import Jaggies from "@assets/configurator/jaggies.svg";
import Spray from "@assets/configurator/spray.svg";
import TokenBeam from "@assets/configurator/token-beam.svg";
import SilverPixiBadge from "@components/pixiPack/silver.png"
import GoldPixiBadge from "@components/pixiPack/gold.png"
import DiamondPixiBadge from "@components/pixiPack/diamond.png"

import BrushesFeature from "@assets/configurator/features/brushes.png";
import SketchFeature from "@assets/configurator/features/sketch.png";
import MapFeature from "@assets/configurator/features/map.png";
import WoodFeature from "@assets/configurator/features/wood.png";
import DitheredGradientFeature from "@assets/configurator/features/dithered-gradient.png";
import DitheringToolFeature from "@assets/configurator/features/dithering-tool.png";
import SkyboxFeature from "@assets/configurator/features/skybox.png";

import MushyPencil from "@assets/configurator/mushys/mushy-pencil.png";
import MushyPirate from "@assets/configurator/mushys/mushy-pirate.png";
import MushyGradient from "@assets/configurator/mushys/mushy-gradient.png";
import MagicMushy from "@assets/configurator/mushys/mushy-magic.png";
import MushyThug from "@assets/configurator/mushys/mushy-thug.png";

export interface ExtensionDisplayData {
    tabBackgroundClass?: string | undefined,
    features: Extension[]
}

export const ExtensionDisplayMap = new Map<string, ExtensionDisplayData>([
    ["PixiLabs.Supporter26Tier1", {
        tabBackgroundClass: "bg-gradient-to-r from-[#646363] to-[#292828]",
        features: [
            {
                image: Brushes.src,
                title: "10 Unique Brushes",
                tabs: [
                    {
                        title: "Brushes",
                        contentHtml: `<img src='${BrushesFeature.src}' alt='An image displaying 10 brushes with various patterns'/>`,
                        mushySays: "These brushes were build using the Node Graph and you can modify them any way you want. I often use the Dense Graphite to make my sketches.",
                        mushyImg: MushyPencil.src
                    }
                ],
            },
            {
                image: Paper.src,
                title: "Paper, Brown Paper and Wood Surfaces",
                tabs: [
                    {
                        title: "paper",
                        contentHtml: `<img src='${SketchFeature.src}' alt='An image displaying paper-like surface with a bird'/>`,
                        mushySays: "Each time you open the paper workspace it is as if you turned a page of your sketch book.",
                        mushyImg: MushyPencil.src
                    },
                    {
                        title: "brown_paper",
                        contentHtml: `<img src='${MapFeature.src}' alt='An image displaying a pirate map on brown paper'/>`,
                        mushySays: "Hey, you, deckman! Create a treasure map in PixiEditor so that we can prank the other sailors.",
                        mushyImg: MushyPirate.src
                    },
                    {
                        title: "wood",
                        contentHtml: `<img src='${WoodFeature.src}' alt='An image displaying two flowers on wood-like surface'/>`,
                        mushySays: "With the wood sufrace there is no more need to go to the garage and look for wood pieces."
                    }
                ],
            },
            { image: SilverPixiBadge.src, title: "Limited 2026 Supporter Badge" },
            { image: Support.src, title: "Support PixiEditor Development" },
        ]
    }],
    ["PixiLabs.Supporter26Tier2", {
        tabBackgroundClass: "bg-gradient-to-r from-[#998444] to-[#4A4023]",
        features: [
            { image: Brushes.src },
            { image: Paper.src },
            { image: GoldPixiBadge.src },
            { image: Support.src },
            { image: PixelArtTools.src, title: "Advanced Pixel Art Tools" },
            {
                image: Reusable.src,
                title: "Reusable Animation Workspace",
                tabs: [
                    {
                        title: "reusable_animation",
                        mushySays: "Now watch closely want happens if you run too much in your life.. Don’t say I didn’t warn you."
                    }
                ]
            },
        ]
    }],
    ["PixiLabs.Supporter26Tier3", {
        tabBackgroundClass: "bg-gradient-to-r from-[#7F73C8] to-[#45388F]",
        features: [
            { image: Brushes.src },
            { image: Paper.src },
            { image: DiamondPixiBadge.src },
            { image: Support.src },
            { image: Reusable.src },
            { image: PixelArtTools.src },
            { image: Skybox360.src, title: "360° Skybox Workspace" },
            { image: SkyboxCubemap.src, title: "Cubemap Skybox Workspace" },
            { image: SkyboxEqui.src, title: "Equirectangular to Cubemap Workspace" },
            { image: NormalMap.src, title: "Normal Map Workspace" },
            { image: Tile.src, title: "Tile Texturing Workspace " },
            { image: Cube.src, title: "3D Cube Workspace" }
        ]
    }],
    ["PixiLabs.TexturingBundle", {
        tabBackgroundClass: "bg-gradient-to-r from-[#234A50] to-[#06373F]",
        features: [
            { image: Skybox360.src, title: "360° Skybox Workspace" },
            { image: SkyboxCubemap.src, title: "Cubemap Skybox Workspace" },
            { image: SkyboxEqui.src, title: "Equirectangular to Cubemap Workspace" },
            { image: NormalMap.src, title: "Normal Map Workspace" },
            { image: Tile.src, title: "Tile Texturing Workspace " },
            { image: Cube.src, title: "3D Cube Workspace" }
        ]
    }],
    ["PixiLabs.AdvancedPixelArt", {
        features: [
            {
                image: DitheringTool.src,
                title: "Dithering Tool",
                tabs: [
                    {
                        title: "dithering_tool",
                        mushySays: "♫ “And then only city lights will brighten the night sky and I will be set free from the people” ♫",
                        contentHtml: `<img src='${DitheringToolFeature.src}' alt='An image displaying a pixel art city with dithering'/>`,

                    }
                ]
            },
            {
                image: DitheredGradient.src,
                title: "Dithered Gradient",
                tabs: [
                    {
                        title: "dithered_gradient",
                        mushyImg: MushyGradient.src,
                        mushySays: "Good dithered gradient. How many colors could you fit there?",
                        contentHtml: `<img src='${DitheredGradientFeature.src}' alt='An image displaying a dithered gradient going from top left dark red to bottom right light red'/>`,

                    }
                ]
            },
            {
                image: Jaggies.src,
                title: "Jaggies Remover",
                tabs: [
                    {
                        title: "jaggies_remover",
                        mushyImg: MagicMushy.src,
                        mushySays: "Abracadabra! With a single touch of this magic tool I’ll remove all jaggies from your art edges.",
                        contentHtml: `<video loop autoplay muted src='https://cdn.pixilabs.eu/PixiLabs.AdvancedPixelArt/public/jaggies.mp4' alt='A video of jaggies tool'/>`,
                    }
                ]
            },
        ]
    }],
    ["PixiEditor.SprayTool", {
        features: [
            {
                image: Spray.src,
                tabs: [
                    {
                        title: "spray_tool",
                        mushyImg: MushyThug.src,
                        mushySays: "Yo, I’m going to make some street art, you wanna join?"
                    }
                ]
            },
        ]
    }],
    ["PixiEditor.TokenBeam", {
        features: [
            { image: TokenBeam.src },
        ]
    }],
    ["PixiLabs.SkyboxWorkspaces", {
        features: [
            {
                image: Skybox360.src,
                title: "360° Skybox Workspace",
                tabs: [
                    {
                        title: "360_skybox",
                        contentHtml: `<img src='${SkyboxFeature.src}' alt='An image a night sky with "this is a skybox!" text'/>`,
                        mushySays: "Whoa, how is it possible to see the stars when the sky is so bright? Kudos to the photographer!"
                    }
                ]
            },
            {
                image: SkyboxCubemap.src,
                title: "Cubemap Skybox Workspace",

                tabs: [
                    {
                        title: "cubemap_skybox",
                        contentHtml: `<img src='${SkyboxFeature.src}' alt='An image a night sky with "this is a skybox!" text'/>`,
                        mushySays: "What, whaaat, WHAT!! Where is the ground underneath my stem?! I want to sit back in the soil!"
                    }
                ]
            },
            {
                image: SkyboxEqui.src,
                title: "Equirectangular to Cubemap Workspace",
                tabs: [
                    {
                        title: "skybox_converter",
                        contentHtml: `<img src='${SkyboxFeature.src}' alt='An image a night sky with "this is a skybox!" text'/>`,
                        mushySays: "Nice, that was a quick one!"
                    }
                ]
            },
        ]
    }],
    ["PixiLabs.BasicTexturingWorkspaces", {
        features: [
            { image: Tile.src, title: "Tile Texturing Workspace " },
            { image: Cube.src, title: "3D Cube Workspace" }
        ]
    }],
    ["PixiLabs.NormalMapWorkspace", {
        features: [
            { image: NormalMap.src, title: "Normal Map Workspace" },
        ]
    }],
])