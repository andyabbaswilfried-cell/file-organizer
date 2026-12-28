# File Organizer

A simple Node.js command-line tool that organizes files from a selected directory into folders based on file type.

## Features

- Moves images into an `images` folder
- Moves text and PDF files into a `documents` folder
- Moves MP3 and MP4 files into a `videos` folder
- Creates destination folders when they do not already exist

## Requirements

- [Node.js](https://nodejs.org/)

No external npm packages are required.

## Installation

Clone or download this repository, then open a terminal in the project directory:

```powershell
cd "C:\Users\andya\Documents\perso\project node js\file organizer"
npm install
```

`npm install` is optional because the project has no dependencies.

## Usage

Run the organizer:

```powershell
node index.js
```

Enter the full path of the directory you want to organize when prompted:

```text
Give me directory plz C:\Users\YourName\Downloads
```

The tool creates the following folders inside that directory:

| Destination | File extensions |
| --- | --- |
| `images` | `.jpg`, `.jpeg`, `.PNG`, `.webp` |
| `documents` | `.txt`, `.pdf` |
| `videos` | `.mp3`, `.mp4` |

## Example

Before:

```text
Downloads/
├── photo.jpg
├── notes.txt
└── clip.mp4
```

After:

```text
Downloads/
├── images/
│   └── photo.jpg
├── documents/
│   └── notes.txt
└── videos/
    └── clip.mp4
```

## Notes

- File extensions are case-sensitive in the current implementation.
- The tool moves files found directly inside the selected directory; it does not recursively scan subdirectories.
- Destination folders are created automatically.

