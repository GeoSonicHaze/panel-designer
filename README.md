# Panel Designer · v0.7 Public Beta

Design a custom front panel for your Eurorack module, even if you’ve never used KiCad. Panel Designer runs in your browser, works without an account, and processes your designs on your device.

**[Open the editor](https://geosonichaze.github.io/panel-designer/app/)** · **[Download standalone ZIP](https://geosonichaze.github.io/panel-designer/downloads/panel-designer-v0.7-public-beta.zip)** · [Project page](https://geosonichaze.github.io/panel-designer/)

Tested in desktop Google Chrome. Other browsers haven’t been tested for this release. For offline use, extract the ZIP and open **Panel Designer.html**.

![Panel Designer workspace](screenshots/Interface%20screenshot.png)

## From a reference to your own panel

1. **Start with a blank panel or a reference.** Take a straight-on photo or use a PDF, set the real dimensions and mark the hole centres. You can also import a KiCad board or use Gerber and Excellon files to find outlines and cutouts.
2. **Lay out the hardware.** Place jacks, pots and switches, then add custom openings for displays and other parts.
3. **Create your artwork.** Draw shapes, trace a logo, load your own fonts and add labels. Try silkscreen, exposed metal with an ENIG or HASL finish, copper relief or light windows.
4. **Save your work.** Open your JSON project later to continue editing. Keep reference images and custom font files separately.
5. **Inspect the result.** Rotate the panel in 3D, inspect the layers in KiCad view and run Check before exporting.

![Panel in 3D Preview](screenshots/3d%20preview%20screenshot.png)

## Choose your export

| Format | Use |
| --- | --- |
| Gerber + Drill ZIP | Order an FR-4 panel. Inspect the layers in KiCad Gerber Viewer or another compatible viewer. |
| SVG | Edit vector artwork and cutting contours in Inkscape or Illustrator. |
| DXF | Open the panel outline and cutouts in CAD software. |
| PDF | Print a drilling template at 100% and verify the scale bar. |

**Before ordering**, check dimensions and clearances against your hardware. Read both files in the Gerber ZIP. **README.txt** contains fabrication notes and **BEFORE-YOU-ORDER.txt** explains the order settings. Confirm your manufacturer’s capabilities before submitting the files.

| Blank panel in the editor | 3D preview |
| --- | --- |
| ![Blank panel layout](screenshots/Zaglushka.png) | ![Blank panel preview](screenshots/Zaglushka%203D.png) |

## Public beta

This release focuses on **FR-4 panels for 3U Eurorack and 1U Intellijel**. Other formats are in development. Aluminium panels are planned.

[Report a bug or suggest a feature](https://tally.so/r/X5DbRY) · [Support GeoSonicHaze on Boosty](https://boosty.to/geosonichaze/donate)

This repository contains the compiled release. See the [end-user licence](LICENSE.txt) and [third-party notices](app/licenses/THIRD-PARTY-NOTICES.txt).
