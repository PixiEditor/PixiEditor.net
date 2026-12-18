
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

import SilverPixiBadge from "@components/pixiPack/silver.png";
import GoldPixiBadge from "@components/pixiPack/gold.png";
import DiamondPixiBadge from "@components/pixiPack/diamond.png";

import BrushesFeature from "@assets/configurator/features/brushes.png";
import SketchFeature from "@assets/configurator/features/sketch.png";
import MapFeature from "@assets/configurator/features/map.png";
import WoodFeature from "@assets/configurator/features/wood.png";
import DitheredGradientFeature from "@assets/configurator/features/dithered-gradient.png";
import DitheringToolFeature from "@assets/configurator/features/dithering-tool.png";
import SkyboxFeature from "@assets/configurator/features/skybox.png";
import ReusableAnimationFeature from "@assets/videos/configurator/configurator_reusable_animation.webm";
import SprayFeature from "@assets/videos/configurator/configurator_spray.webm";
import HeightMapFeature from "@assets/configurator/features/normal_map.png"
import ShadedFeature from "@assets/configurator/features/shaded.png"
import NormalFeature from "@assets/configurator/features/normal.png"
import TileFeature from "@assets/configurator/features/tile.png"
import TiledFeature from "@assets/configurator/features/tiled.png"
import InfiniteFeature from "@assets/configurator/features/infinite.png"
import BoxTexture from "@assets/configurator/features/box-texture.png"

import PaletteFeature from "@assets/configurator/features/palette.png";

import SkyboxCubemapOrange from "@assets/configurator/features/skybox-cubemap-orange.png";
import SkyboxEquiOrange from "@assets/configurator/features/skybox-equi-orange.png";

import MushyPencil from "@assets/configurator/mushys/mushy-pencil.png";
import MushyPirate from "@assets/configurator/mushys/mushy-pirate.png";
import MushyGradient from "@assets/configurator/mushys/mushy-gradient.png";
import MagicMushy from "@assets/configurator/mushys/mushy-magic.png";
import MushyThug from "@assets/configurator/mushys/mushy-thug.png";

import SkyboxAsset from "@assets/configurator/skybox.png";
import SkyboxCubemapAsset from "@assets/configurator/skybox-cube.png";

export interface ExtensionDisplayData {
    tabBackgroundClass?: string;
    features: Extension[];
}

const imageHtml = (src: string, alt: string) =>
    `<img src="${src}" alt="${alt}" />`;

const videoHtml = (src: string) =>
    `<video loop autoplay muted src="${src}"></video>`;

const brushesFeature: Extension = {
    image: Brushes.src,
    title: "10 Unique Brushes",
    tabs: [
        {
            title: "brushes",
            mushyImg: MushyPencil.src,
            outputs: [
                {
                    title: "Default",
                    contentHtml: imageHtml(
                        BrushesFeature.src,
                        "An image displaying 10 brushes with various patterns"
                    ),
                    mushySays:
                        "These brushes were build using the Node Graph and you can modify them any way you want. I often use the Dense Graphite to make my sketches."
                }
            ]
        }
    ]
};

const paperFeature: Extension = {
    image: Paper.src,
    title: "Paper, Brown Paper and Wood Surfaces",
    tabs: [
        {
            title: "paper",
            mushyImg: MushyPencil.src,
            outputs: [
                {
                    title: "Default",
                    contentHtml: imageHtml(
                        SketchFeature.src,
                        "An image displaying paper-like surface with a bird"
                    ),
                    mushySays:
                        "Each time you open the paper workspace it is as if you turned a page of your sketch book."
                }
            ]
        },
        {
            title: "brown_paper",
            mushyImg: MushyPirate.src,
            outputs: [
                {
                    title: "Default",
                    contentHtml: imageHtml(
                        MapFeature.src,
                        "An image displaying a pirate map on brown paper"
                    ),
                    mushySays:
                        "Hey, you, deckman! Create a treasure map in PixiEditor so that we can prank the other sailors."
                }
            ]
        },
        {
            title: "wood",
            outputs: [
                {
                    title: "Default",
                    contentHtml: imageHtml(
                        WoodFeature.src,
                        "An image displaying two flowers on wood-like surface"
                    ),
                    mushySays:
                        "With the wood surface there is no more need to go to the garage and look for wood pieces."
                }
            ]
        }
    ]
};

const supportFeature: Extension = {
    image: Support.src,
    title: "Support PixiEditor Development",
    tabs: [
        {
            outputs: [
                {
                    title: "",
                    mushySays: "Thanks to you I can grow!"
                }
            ],
        }
    ]
};

const ditheringToolFeature: Extension = {
    image: DitheringTool.src,
    title: "Dithering Tool",
    tools: [
        {
            title: "Dithering Tool",
            icon: DitheringTool.src,
            selected: true
        },
        {
            title: "Dithered Gradient",
            icon: DitheredGradient.src
        },
        {
            title: "Jaggies Remover",
            icon: Jaggies.src
        }
    ],

    tabs: [
        {
            title: "dithering_tool",
            outputs: [
                {
                    title: "Default",
                    mushySays:
                        "♫ “And then only city lights will brighten the night sky and I will be set free from the people” ♫",
                    contentHtml: imageHtml(
                        DitheringToolFeature.src,
                        "An image displaying a pixel art city with dithering"
                    )
                }
            ]
        }
    ]
};

const ditheredGradientFeature: Extension = {
    image: DitheredGradient.src,
    title: "Dithered Gradient",
    tools: [
        {
            title: "Dithering Tool",
            icon: DitheringTool.src,
        },
        {
            title: "Dithered Gradient",
            icon: DitheredGradient.src,
            selected: true
        },
        {
            title: "Jaggies Remover",
            icon: Jaggies.src
        }
    ],
    tabs: [
        {
            title: "dithered_gradient",
            mushyImg: MushyGradient.src,
            outputs: [
                {
                    title: "Default",
                    mushySays:
                        "Good dithered gradient. How many colors could you fit there?",
                    contentHtml: imageHtml(
                        DitheredGradientFeature.src,
                        "An image displaying a dithered gradient going from top left dark red to bottom right light red"
                    )
                }
            ]
        }
    ]
};

const jaggiesFeature: Extension = {
    image: Jaggies.src,
    title: "Jaggies Remover",
    tools: [
        {
            title: "Dithering Tool",
            icon: DitheringTool.src,
        },
        {
            title: "Dithered Gradient",
            icon: DitheredGradient.src,
        },
        {
            title: "Jaggies Remover",
            icon: Jaggies.src,
            selected: true
        }
    ],
    tabs: [
        {
            title: "jaggies_remover",
            mushyImg: MagicMushy.src,
            outputs: [
                {
                    title: "Default",
                    mushySays:
                        "Abracadabra! With a single touch of this magic tool I’ll remove all jaggies from your art edges.",
                    contentHtml: videoHtml(
                        "https://cdn.pixilabs.eu/PixiLabs.AdvancedPixelArt/public/jaggies.mp4"
                    )
                }
            ]
        }
    ]
};

const pixelArtToolsFeature: Extension = {
    image: PixelArtTools.src,
    title: "Advanced Pixel Art Tools",
    tabs: [
        ...(ditheredGradientFeature.tabs ?? []),
        ...(ditheringToolFeature.tabs ?? []),
        ...(jaggiesFeature.tabs ?? [])
    ]
};

const reusableAnimationFeature: Extension = {
    image: Reusable.src,
    title: "Reusable Animation Workspace",
    tabs: [
        {
            title: "reusable_animation",
            outputs: [
                {
                    title: "Default",
                    mushySays:
                        "Now watch closely want happens if you run too much in your life.. Don’t say I didn’t warn you.",
                    contentHtml: videoHtml(ReusableAnimationFeature)
                }
            ]
        }
    ]
};

const skybox360Feature: Extension = {
    image: Skybox360.src,
    title: "360° Skybox Workspace",
    tabs: [
        {
            title: "360_skybox",
            outputs: [
                {
                    title: "Default",
                    contentHtml: imageHtml(SkyboxFeature.src, "Skybox with 'this is skybox text'"),
                    mushySays:
                        "Whoa, how is it possible to see the stars when the sky is so bright? Kudos to the photographer!"
                },
                {
                    title: "3D Preview",
                    contentHtml: `<div id="cubemap-container" data-cubemap='${SkyboxAsset.src}'></div>`,
                    mushySays:
                        "Now close your eyes and imagine that you are in this place... You can also drag the canvas to look around - but where’s the fun?"
                }
            ]
        }
    ]
};

const skyboxCubemapFeature: Extension = {
    image: SkyboxCubemap.src,
    title: "Cubemap Skybox Workspace",
    tabs: [
        {
            title: "cubemap_skybox",
            outputs: [
                {
                    title: "Default",
                    contentHtml: imageHtml(SkyboxCubemapAsset.src, 'Skybox cubemap texture'),
                    enableBg: true,
                    mushySays:
                        "It is called a skybox, but what would happen if I’d use it to make a 3D room? Is it even legal?"
                },
                {
                    title: "3D Preview",
                    contentHtml: `<div id="cubemap-container" data-cubemap='${SkyboxCubemapAsset.src}'></div>`,
                    mushySays:
                        "What, whaaat, WHAT!! Where is the ground underneath my stem?! I want to sit back in the soil!"
                }
            ]
        }
    ]
};

const skyboxEquiFeature: Extension = {
    image: SkyboxEqui.src,
    title: "Equirectangular to Cubemap Workspace",
    tabs: [
        {
            title: "skybox_converter",
            outputs: [
                {
                    title: "Input",
                    contentHtml: imageHtml(
                        SkyboxEquiOrange.src,
                        'A cubemap orange image of a sky'
                    ),
                    mushySays: "I’m curious how this sunset would look as cubes. Should we switch to the cubemap view?"
                },
                {
                    title: "Output",
                    contentHtml: imageHtml(
                        SkyboxCubemapOrange.src,
                        'Cubemap version of sky image'
                    ),
                    enableBg: true,
                    mushySays: "Nice, that was easy!"
                }
            ]
        }
    ]
};

const normalMapFeature: Extension = {
    image: NormalMap.src,
    title: "Normal Map Workspace",
    tabs: [
       {
            title: "normal_map",
            outputs:[
                {
                    title: "Default",
                    contentHtml: imageHtml(HeightMapFeature.src, "Height map of bricks"),
                },
                {
                    title: "Shaded",
                    contentHtml: imageHtml(ShadedFeature.src, "Shaded version of bricks height map"),
                },
                {
                    title: "Normal Map",
                    contentHtml: imageHtml(NormalFeature.src, "Shaded version of bricks height map"),
                }
            ]
       } 
    ]
};

const tileFeature: Extension = {
    image: Tile.src,
    title: "Tile Texturing Workspace",
    tabs: [
        {
            title: "3d_cube_texturing",
            outputs: [
                {
                    title: "Default",
                    contentHtml: imageHtml(TiledFeature.src, "Tiled image"),
                },
                {
                    title: "Texture",
                    contentHtml: imageHtml(TileFeature.src, "Tile image"),
                },
                {
                    title: "Infinite",
                    contentHtml: imageHtml(InfiniteFeature.src, "Very tiled image"),
                }
            ]
        }
    ]
};

const cubeFeature: Extension = {
    image: Cube.src,
    title: "3D Cube Workspace",
    tabs: [
        {
            outputs: [
                {
                    title: "Edit",
                    contentHtml: imageHtml(BoxTexture.src, "Box cube texture"),
                },
                {
                    title: "Preview",
                    contentHtml: `<div id="cube-container" data-cubemap='${BoxTexture.src}'></div>`,
                }
            ]
        }
    ]
};

const sprayFeature: Extension = {
    image: Spray.src,
    tools:[
        {
            title: "Spray Tool",
            icon: Spray.src,
            selected: true
        }
    ],
    tabs: [
        {
            title: "spray_tool",
            mushyImg: MushyThug.src,
            outputs: [
                {
                    title: "Default",
                    mushySays:
                        "Yo, I’m going to make some street art, you wanna join?",
                    contentHtml: videoHtml(SprayFeature)
                }
            ]
        }
    ]
};

const tokenBeamFeature: Extension = {
    image: TokenBeam.src,
    tabs: [
        {
            outputs: [
                {
                    title: "token_beam",
                    mushySays: "This extension will affect your plalette, so take a look at the top right corner!",
                    contentHtml: imageHtml(PaletteFeature.src, 'Mushy with nice gradient colors'),
                    enableBg: true
                }
            ],
            mushyImg: PaletteFeature.src,
            topLeftElement: `<svg xmlns="http://www.w3.org/2000/svg" width="252" height="30" fill="none" viewBox="0 0 252 30"><rect width="28" height="29.153" x="16" fill="#fff" rx="2.4"><animate attributeName="fill" calcMode="discrete" dur="6s" repeatCount="indefinite" values="white;#FF6B6B;#8E7CFF;#FFB347;#55C7A5;#F06CCB;white"/></rect><rect width="28" height="29.153" x="54.4" fill="#1baab8" rx="2.4"><animate attributeName="fill" calcMode="discrete" dur="6s" repeatCount="indefinite" values="#1BAAB8;#FFD93D;#FF6B9D;#5B8DEF;#B5D96C;#9B6BFF;#1BAAB8"/></rect><rect width="28" height="29.153" x="92.8" fill="#007268" rx="2.4"><animate attributeName="fill" calcMode="discrete" dur="6s" repeatCount="indefinite" values="#007268;#6C5CE7;#00B894;#E17055;#0984E3;#D63031;#007268"/></rect><rect width="28" height="29.153" x="131.2" fill="#ffbd00" rx="2.4"><animate attributeName="fill" calcMode="discrete" dur="6s" repeatCount="indefinite" values="#FFBD00;#00CEC9;#FD79A8;#A29BFE;#E84393;#74B9FF;#FFBD00"/></rect><rect width="28" height="29.153" x="169.6" fill="#e9a200" rx="2.4"><animate attributeName="fill" calcMode="discrete" dur="6s" repeatCount="indefinite" values="#E9A200;#E056FD;#55EFC4;#FAB1A0;#6C5CE7;#FDCB6E;#E9A200"/></rect><rect width="28" height="29.153" x="208" fill="#d62700" rx="2.4"><animate attributeName="fill" calcMode="discrete" dur="6s" repeatCount="indefinite" values="#D62700;#0984E3;#FDCB6E;#00B894;#FF7675;#A29BFE;#D62700"/></rect></svg>`
        }
    ]
};

export const ExtensionDisplayMap = new Map<string, ExtensionDisplayData>([
    [
        "PixiLabs.Supporter26Tier1",
        {
            tabBackgroundClass:
                "bg-gradient-to-r from-[#646363] to-[#292828]",
            features: [
                brushesFeature,
                paperFeature,
                {
                    image: SilverPixiBadge.src,
                    title: "Limited 2026 Supporter Badge",
                    tabs: [
                        {
                            outputs: [
                                {
                                    title: "",
                                    mushySays: "Oh, I see you found the hidden gem! I look good on that photo, don’t I?"
                                }
                            ],
                            profileBadgeSrc: SilverPixiBadge.src
                        }
                    ]
                },
                supportFeature
            ]
        }
    ],
    [
        "PixiLabs.Supporter26Tier2",
        {
            tabBackgroundClass:
                "bg-gradient-to-r from-[#998444] to-[#4A4023]",
            features: [
                {
                    ...brushesFeature,
                    title: undefined
                },
                {
                    ...paperFeature,
                    title: undefined
                },
                {
                    image: GoldPixiBadge.src,
                    tabs: [
                        {
                            outputs: [
                                {
                                    title: "",
                                    mushySays: "Oh, I see you found the hidden gem! I look good on that photo, don’t I?"
                                }
                            ],
                            profileBadgeSrc: GoldPixiBadge.src,
                        }
                    ]
                },
                {
                    ...supportFeature,
                    title: undefined
                },
                pixelArtToolsFeature,
                reusableAnimationFeature
            ]
        }
    ],
    [
        "PixiLabs.Supporter26Tier3",
        {
            tabBackgroundClass:
                "bg-gradient-to-r from-[#7F73C8] to-[#45388F]",
            features: [
                {
                    ...brushesFeature,
                    title: undefined
                },
                {
                    ...paperFeature,
                    title: undefined
                },
                {
                    image: DiamondPixiBadge.src,
                    tabs: [
                        {
                            outputs: [
                                {
                                    mushySays: "Oh, I see you found the hidden gem! I look good on that photo, don’t I?"
                                }
                            ],
                            profileBadgeSrc: DiamondPixiBadge.src,
                        }
                    ]
                },
                {
                    ...supportFeature,
                    title: undefined
                },
                {
                    ...reusableAnimationFeature,
                    title: undefined
                },
                pixelArtToolsFeature,
                skybox360Feature,
                skyboxCubemapFeature,
                skyboxEquiFeature,
                normalMapFeature,
                tileFeature,
                cubeFeature
            ]
        }
    ],
    [
        "PixiLabs.TexturingBundle",
        {
            tabBackgroundClass:
                "bg-gradient-to-r from-[#234A50] to-[#06373F]",
            features: [
                skybox360Feature,
                skyboxCubemapFeature,
                skyboxEquiFeature,
                normalMapFeature,
                tileFeature,
                cubeFeature
            ]
        }
    ],
    [
        "PixiLabs.AdvancedPixelArt",
        {
            features: [
                ditheringToolFeature,
                ditheredGradientFeature,
                jaggiesFeature
            ]
        }
    ],
    [
        "PixiEditor.SprayTool",
        {
            features: [sprayFeature]
        }
    ],
    [
        "PixiEditor.TokenBeam",
        {
            features: [tokenBeamFeature]
        }
    ],
    [
        "PixiLabs.SkyboxWorkspaces",
        {
            features: [
                skybox360Feature,
                skyboxCubemapFeature,
                skyboxEquiFeature
            ]
        }
    ],
    [
        "PixiLabs.BasicTexturingWorkspaces",
        {
            features: [tileFeature, cubeFeature]
        }
    ],
    [
        "PixiLabs.NormalMapWorkspace",
        {
            features: [normalMapFeature]
        }
    ]
]);
