# ULTRAKILL Save Forge

A browser-based, local-first workbench for ULTRAKILL `.bepis` save files.

## Current status

This repository currently contains the UI prototype:
- Responsive English interface.
- Select or drag-and-drop a `.bepis` file.
- Display basic file metadata.
- Download an unchanged copy of the selected file.
- File data is handled in the browser and is not uploaded.

**Save parsing, editing, and new-save generation are not implemented yet.** The UI does not claim that an imported file is valid or compatible.

## Planned work

1. Identify and document the save format using known-good sample files and a reference implementation.
2. Implement a non-executing NRBF/BinaryFormatter record parser. Never deserialize untrusted files by instantiating arbitrary .NET objects.
3. Add schema validation and safe editing for supported progression fields.
4. Implement new-save generation from a verified minimal template.
5. Test round trips against PC ULTRAKILL and the UltraDroid port separately.
6. Add automated fixtures, malformed-file tests, and GitHub Pages deployment.

## Development

No build step is required. Open `index.html` in a modern browser or serve this directory with a static HTTP server.

## Security and compatibility

Treat save files as untrusted input. The eventual parser must enforce file-size limits, record limits, supported record types, and bounds checks. Do not use .NET `BinaryFormatter.Deserialize` on user-supplied files.

PC and Android-port compatibility must be established with real test files; matching extensions alone do not prove matching schemas.

## License

License to be selected before public release.
