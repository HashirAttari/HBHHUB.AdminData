# Creator CMS & Timeline Engine

> **Create. Publish. Share.**\
> A unified platform for publishing, managing, and experiencing digital content—bringing videos, CodePen projects, and complete web builds together into a single, synchronized playback experience.

---

## Table of Contents

1. Overview
2. Core Philosophy
3. Platform Capabilities
4. Supported Content Types
   - Video
   - CodePen
   - Web Project
5. How Content Publishing Works
6. Managing Content (CRUD)
7. Unified Playback Experience
8. Best Practices & Content Requirements
9. Troubleshooting
10. Frequently Asked Questions (FAQ)
11. Current Limitations

---

## 1\. Overview

Traditional content-sharing platforms focus almost exclusively on video uploads. **Creator CMS** expands this model by supporting multiple digital formats, including videos, interactive CodePen demonstrations, and complete multi-file websites, through a streamlined, URL-based publishing workflow.

Powered by the **Timeline Engine**, the platform automatically calculates content durations, synchronizes playback tracks, and renders every supported format inside one consistent player without requiring manual timeline editing.

The system is designed to simplify content publishing while providing creators with centralized content management and viewers with a unified playback experience.

## 2\. Core Philosophy

Creator CMS is built around the following principles:

- **Simple URL Publishing:** Publish content using externally hosted source URLs instead of uploading large files directly to the CMS.
- **Multi-Format Support:** Seamlessly combine video media with interactive web and code-based experiences.
- **Unified Playback:** Deliver different content types through a single, consistent player interface.
- **Zero-Configuration Timelines:** Automatically calculate durations, handle delays, and synchronize tracks in the background.
- **Centralized Management:** Provide complete lifecycle control over published content through one CMS dashboard.

## 3\. Platform Capabilities

| Feature | Description |
| --- | --- |
| URL-Based Publishing | Publish content using accessible source URLs or hosted ZIP archives. |
| Video Playback | Stream browser-compatible videos with rotation, speed, and buffering controls. |
| CodePen Projects | Render exported CodePen ZIP archives with progressive typing and live previews. |
| Web Projects | Host and run multi-file HTML, CSS, and JavaScript websites packaged as ZIP archives. |
| Automatic Timeline | Automatically calculate durations, pre-delays, post-delays, and active track states. |
| Chapter Navigation | Navigate between important sections using timeline-based chapters. |
| Content Management | Provide complete Create, Read, Update, and Delete (CRUD) functionality. |

## 4\. Supported Content Types

Creator CMS currently supports three publishing categories:

### 4.1 Video

Publish video media using a direct and publicly accessible video URL.

**Requirements**

- A valid, publicly accessible video URL.
- A browser-compatible video format, such as MP4 or WebM.
- A hosting service that allows direct media access.

**Publishing Workflow**

1. Open the Creator CMS dashboard.
2. Create a new content entry.
3. Select **Video** as the content type.
4. Enter the video source URL.
5. Complete the content metadata, including title, description, and thumbnail.
6. Save or publish the entry.

**Supported Player Features**

- Play and pause controls.
- Timeline seeking.
- Playback speed adjustment.
- Volume control and mute functionality.
- Video rotation.
- Buffering management.
- Automatic timeline synchronization.

### 4.2 CodePen

Creator CMS supports projects developed on CodePen through exported ZIP archives.

> **Important:** A hosted URL pointing directly to an exported CodePen ZIP archive is required. Standard CodePen webpage URLs are not supported as content sources.

**Preparing Your CodePen Project**

1. Open [CodePen](<https://codepen.io>).
2. Build and test your HTML, CSS, and JavaScript project.
3. Open the Export option in the CodePen editor.
4. Download the exported `.zip` archive.
5. Upload the archive to a reliable hosting service that provides a publicly accessible direct URL.

**Publishing Workflow**

1. Open Creator CMS.
2. Create a new content entry.
3. Select **CodePen** as the content type.
4. Paste the hosted ZIP archive URL.
5. Enter the required content details.
6. Save or publish the entry.

**Supported Player Features**

- Multi-file project support.
- Live sandboxed iframe previews.
- Automatic file sequencing.
- Character-by-character typing animations.
- Configurable typing speed.
- Pre-delay and post-delay intervals.

### 4.3 Web Project

Creator CMS also supports complete, multi-file websites packaged as hosted ZIP archives.

This allows creators to publish full web experiences containing HTML, CSS, JavaScript, images, and other supporting assets.

**Recommended Folder Structure**

```text
my-web-project/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── images/
│   └── banner.png
│
└── assets/
    └── logo.svg
```

**Project Requirements**

- A valid `index.html` file must exist in the root directory.
- CSS, JavaScript, and media assets must use valid relative paths.
- All referenced files must be included in the ZIP archive.
- The project should be tested locally before publishing.

**Publishing Workflow**

1. Prepare and test the complete website project.
2. Verify that all CSS, JavaScript, and media assets load correctly.
3. Compress the project folder into a `.zip` archive.
4. Upload the ZIP archive to a publicly accessible hosting service.
5. Copy the direct ZIP download URL.
6. Open Creator CMS.
7. Select **Web Project** as the content type.
8. Paste the hosted ZIP URL.
9. Add the required content metadata.
10. Save or publish the entry.

---

## 5\. How Content Publishing Works

Creator CMS uses a lightweight, URL-driven publishing pipeline. Creators do not need to upload raw project files directly to the CMS.

Instead, they provide publicly accessible source URLs that the platform processes automatically.

### Publishing Workflow

```text
                 CREATOR
                    |
                    v
             Open Creator CMS
                    |
                    v
          Select Content Type
                    |
       +------------+------------+
       |            |            |
       v            v            v
     Video        CodePen     Web Project
       |            |            |
       +------------+------------+
                    |
                    v
          Provide Source URL
                    |
                    v
              Save / Publish
                    |
                    v
              Timeline Engine
                    |
                    v
          Automatic Duration &
             Synchronization
                    |
                    v
           Unified Viewer Experience
```

### Expected Source Formats

| Content Type | Expected Source Format |
| --- | --- |
| Video | Direct, accessible video media URL |
| CodePen | Direct URL to an exported CodePen `.zip` archive |
| Web Project | Direct URL to a hosted website `.zip` archive |

Once published, the Timeline Engine processes the content and prepares it for synchronized playback.

## 6\. Managing Content (CRUD)

The Creator CMS dashboard provides complete control over the published content library through four primary operations.

### 6.1 Create

Creators can add new content entries by:

- Selecting a content type.
- Providing the source URL.
- Adding metadata, including title and description.
- Attaching a thumbnail.
- Saving or publishing the entry.

### 6.2 Read

Creators can browse existing content entries and inspect their configurations, metadata, and source details.

### 6.3 Update

Creators can modify existing entries by:

- Editing titles and descriptions.
- Updating thumbnails.
- Replacing source URLs.
- Updating other available content details.

Any replacement source URL must match the selected content type.

### 6.4 Delete

Creators can permanently remove outdated or unwanted content entries from their library.

---

## 7\. Unified Playback Experience

The Timeline Engine normalizes different content formats into a synchronized playback timeline.

Rather than requiring creators to manually configure individual tracks, the engine automatically handles timeline construction and synchronization.

### Automatic Timeline Processing

The engine calculates:

- Content start times.
- Content end times.
- Total playback durations.
- Video durations using media metadata.
- Code-based playback durations using typing speed.
- Combined durations based on project file lengths.
- Optional pre-delay intervals.
- Optional post-delay intervals.
- Active playback track states.

This creates a unified playback experience regardless of the underlying content format.

### Supported Player Controls

| Category | Controls |
| --- | --- |
| Transport | Play, Pause, Seek, Loop, and Replay |
| Audio | Volume Slider and Mute Toggle |
| Playback | Playback Speed Adjustment |
| Navigation | Chapter Navigation |
| Display | Fullscreen Mode |
| Advanced Viewing | Picture-in-Picture (PiP) |

All supported content types are presented through a consistent viewer interface.

---

## 8\. Best Practices & Content Requirements

To ensure reliable publishing and playback, creators should follow these recommendations.

### 8.1 Use Stable Hosting

Ensure that video files and ZIP archives remain publicly accessible.

Broken, private, or expired links may prevent the player from retrieving content.

### 8.2 Use Relative File Paths

For CodePen and Web Projects, use relative paths when referencing project assets.

**Recommended:**

```html
<link rel="stylesheet" href="./css/style.css" />
<script src="./js/script.js"></script>
<img src="./images/banner.png" alt="Banner" />
```

This helps ensure that assets resolve correctly inside the sandboxed preview environment.

### 8.3 Include a Valid Entry Point

Every Web Project must contain a valid `index.html` file in the root directory of the ZIP archive.

### 8.4 Verify Before Publishing

Before adding content to the CMS:

- Test video URLs directly in a browser.
- Verify ZIP archive downloads.
- Check project folder structures.
- Confirm that CSS and JavaScript files load correctly.
- Test all referenced images and assets.

### 8.5 Complete Content Metadata

Use clear titles, concise descriptions, and relevant thumbnails to keep the CMS library organized and easy to navigate.

---

## 9\. Troubleshooting

| Issue | Possible Cause | Recommended Fix |
| --- | --- | --- |
| Video does not load | Invalid, private, or broken media URL | Verify that the URL opens directly in a browser without authentication. |
| Video duration missing | Server blocked metadata retrieval | Check hosting permissions, media accessibility, and format compatibility. |
| ZIP fails to process | Inaccessible or invalid ZIP URL | Confirm that the URL points directly to a valid `.zip` download. |
| Blank code preview | Missing `index.html` entry point | Ensure `index.html` exists in the root directory of the project archive. |
| Styles or scripts missing | Broken file references | Verify relative paths and exact filenames. |
| Timeline freezes | Active buffering or network interruption | Check the network connection and allow media buffering to complete. |

---

## 10\. Frequently Asked Questions (FAQ)

### Q1. Can I upload video or ZIP files directly to the CMS?

**Answer:** No. Publishing is strictly URL-based. Videos and ZIP archives must be hosted externally, and their direct URLs must be provided to the CMS.

### Q2. Can I paste a regular CodePen link?

**Answer:** No. Standard CodePen webpage URLs, such as `codepen.io/user/pen/...`, are not supported as content sources.

You must export your project as a `.zip` archive, host it online, and provide the direct ZIP URL.

### Q3. Do I need to manually build or edit timelines?

**Answer:** No. The Timeline Engine automatically calculates durations, handles delays, and synchronizes playback tracks.

Manual timeline construction is not required.

### Q4. Are multi-file web projects supported?

**Answer:** Yes. Both CodePen exports and Web Project ZIP archives support multiple HTML, CSS, JavaScript, and media asset files.

### Q5. What happens if my hosted source URL goes offline?

**Answer:** The player will no longer be able to retrieve or render the associated content until the source URL is restored or the content entry is updated with a working URL.

---

## 11\. Current Limitations

Creator CMS currently operates with the following limitations:

### 11.1 Three Content Categories

Only three creator-facing content types are currently supported:

- Video
- CodePen
- Web Project

### 11.2 No Direct File Uploads

The platform uses an external URL-based publishing workflow.

Creators must host their video files and ZIP archives externally and provide accessible URLs.

### 11.3 No Visual Timeline Editor

Timeline construction, duration calculation, and track synchronization are handled automatically by the Timeline Engine.

Creators cannot manually construct or modify timelines through a visual track-editing interface.

---

## Conclusion

**Creator CMS & Timeline Engine** provides a unified approach to publishing and experiencing multiple forms of digital content.

By combining URL-based publishing, centralized content management, multi-format support, and automatic timeline synchronization, the platform simplifies the entire content lifecycle.

Whether publishing a video, an interactive CodePen demonstration, or a complete multi-file website, creators can manage everything through one CMS and deliver it through one synchronized playback experience.

> **Create. Publish. Share. One platform. One timeline. One unified experience.**
