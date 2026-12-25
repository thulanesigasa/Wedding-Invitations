# Photography and source licensing

The three central photographs are authentic, credited photography. They are used as visual inspiration within the fictional invitation, not as proof of the couple, their own wedding bands or the fictitious Tide House venue.

| Local file | Photographer and original image | Usage |
| --- | --- | --- |
| `horizon.webp` | Ros NL, [Scenic Rocky Beach in Hermanus, South Africa](https://www.pexels.com/photo/scenic-rocky-beach-in-hermanus-south-africa-34468314/) | Actual Hermanus coastal panorama |
| `shore.webp` | Marcio Norris, [Gold Wedding Bands on Sand](https://www.pexels.com/photo/gold-wedding-bands-on-sand-3488259/) | Real wedding jewellery photographed in Brazil; illustrative detail |
| `terrace.webp` | Luiz Lorencetti, [Beautiful Beachside Wedding Arch with Ocean View](https://www.pexels.com/photo/beautiful-beachside-wedding-arch-with-ocean-view-31224897/) | Ceremony styling inspiration; not a photo of the fictional venue |

Each image page identifies it as free to use under the [Pexels License](https://www.pexels.com/license/), verified on 25 December 2026. Pexels permits commercial use and modification in websites, including templates. The [terms](https://www.pexels.com/terms-of-service/) distinguish creative integrated use from standalone stock distribution. These are optimized, mildly colour-balanced assets integrated in an authored invitation, with original depth-relief meshes, typography, camera choreography and interaction. Do not redistribute or sell the individual photos as standalone stock, imply a photographer's endorsement, use them as trademarks, or substitute identifiable people for the example couple.

The small `*-depth.webp` textures are hand-authored grayscale masks of the actual picture's coastline, sand, rings and arch planes; they contain no generated photographic content and are only used to give the existing photograph geometric depth in the WebGL camera. All three underlying photos are locally stored optimized WebP, not hotlinked, and no third-party image service is contacted during use.

If using this template for an actual wedding, replace the illustrative ceremony photo with a licensed photograph of the real venue, and the rings with a photograph the couple has authorized, updating the credits and focal positions. Replace the fictitious event information independently.

For an intentional photo refresh, the optional offline `scripts/prepare-photo-relief.py` records the original crop/colour preparation and geometric masks. It requires Python and Pillow, and the three licensed JPEGs named by Pexels ID followed by `-hi.jpg` in a source directory. It does not retrieve images, and is not required for the Next.js app or build. Run `python scripts/prepare-photo-relief.py /path/to/licensed-sources` only when replacing these assets.
