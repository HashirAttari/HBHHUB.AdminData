# 🎨 CSS Relative Colors

> A comprehensive guide to understanding, manipulating, generating, and applying colors dynamically using **CSS Relative Color Syntax**.

---

## 📑 Table of Contents

* [1. Introduction](#1-introduction)
* [2. What Are Relative Colors?](#2-what-are-relative-colors)
* [3. Why Use Relative Colors?](#3-why-use-relative-colors)
* [4. Understanding the Syntax](#4-understanding-the-syntax)
* [5. Supported Color Functions](#5-supported-color-functions)
* [6. Understanding Color Channels](#6-understanding-color-channels)
* [7. Working with RGB](#7-working-with-rgb)
* [8. Working with HSL](#8-working-with-hsl)
* [9. Working with HWB](#9-working-with-hwb)
* [10. Working with LAB and LCH](#10-working-with-lab-and-lch)
* [11. Working with OKLAB and OKLCH](#11-working-with-oklab-and-oklch)
* [12. Working with the `color()` Function](#12-working-with-the-color-function)
* [13. Manipulating Alpha and Transparency](#13-manipulating-alpha-and-transparency)
* [14. Using `calc()`](#14-using-calc)
* [15. Using CSS Custom Properties](#15-using-css-custom-properties)
* [16. Generating Color Variations](#16-generating-color-variations)
* [17. Creating Color Palettes](#17-creating-color-palettes)
* [18. Creating Theme Systems](#18-creating-theme-systems)
* [19. Dynamic Gradients](#19-dynamic-gradients)
* [20. Practical Examples](#20-practical-examples)
* [21. Relative Colors vs `color-mix()`](#21-relative-colors-vs-color-mix)
* [22. Browser Support](#22-browser-support)
* [23. Feature Detection and Fallbacks](#23-feature-detection-and-fallbacks)
* [24. Accessibility Considerations](#24-accessibility-considerations)
* [25. Performance Considerations](#25-performance-considerations)
* [26. Best Practices](#26-best-practices)
* [27. Common Mistakes](#27-common-mistakes)
* [28. Limitations](#28-limitations)
* [29. Complete Design System Example](#29-complete-design-system-example)
* [30. Useful Resources](#30-useful-resources)
* [Conclusion](#conclusion)

---

## 1. Introduction

**CSS Relative Colors** are a modern CSS feature that allows developers to derive new colors from existing colors.

Instead of manually defining multiple color values, developers can use an existing color as the source and modify its individual color channels to produce variations.

For example, consider a primary brand color:

```css
:root {
  --primary: #6366f1;
}
```

Traditionally, lighter and darker variations would need to be defined separately:

```css
:root {
  --primary: #6366f1;
  --primary-light: #818cf8;
  --primary-dark: #4338ca;
  --primary-transparent: rgba(99, 102, 241, 0.2);
}
```

With relative color syntax, these variations can be generated directly from the original color:

```css
:root {
  --primary: #6366f1;

  --primary-light: oklch(from var(--primary) calc(l + 0.1) c h);
  --primary-dark: oklch(from var(--primary) calc(l - 0.1) c h);
  --primary-transparent: rgb(from var(--primary) r g b / 20%);
}
```

This creates a more flexible color system in which the original color becomes the foundation for other colors.

---

## 2. What Are Relative Colors?

A **relative color** is a color generated from another existing color.

The original color is called the **origin color**.

The browser takes the origin color, converts it into the color space specified by the output function, and exposes its individual channels as variables. Those variables can then be reused, modified, replaced, or combined to create a new color.

### Basic Example

```css
.button {
  background-color: blue;
  border-color: hsl(from blue h s calc(l - 15%));
}
```

In this example:

* `blue` is the origin color.
* `hsl()` specifies the output color space.
* `h` represents the original hue.
* `s` represents the original saturation.
* `l` represents the original lightness.
* `calc(l - 15%)` reduces the lightness.

The resulting color maintains the original hue and saturation while becoming darker.

### Another Example

```css
:root {
  --brand: #6366f1;
}

.card {
  background: rgb(from var(--brand) r g b / 10%);
}
```

This creates a translucent version of the brand color. The original RGB channels remain unchanged, while the alpha channel is set to `10%`.

---

## 3. Why Use Relative Colors?

Relative colors provide several advantages:

* **3.1 Dynamic color generation:** Create color variations without manually calculating individual color values.
* **3.2 Maintainable design systems:** Changing a single source color can automatically update dependent colors.
* **3.3 Consistent color relationships:** Maintain consistent hue, saturation, chroma, or lightness relationships between color variations.
* **3.4 Transparency control:** Generate translucent versions of existing colors without manually converting HEX values to RGBA.
* **3.5 Flexible color transformations:** Change individual channels, reverse channels, adjust hue, increase lightness, or reduce chroma.
* **3.6 Modern color management:** Use advanced color spaces such as OKLCH and OKLAB for more perceptually consistent transformations.
* **3.7 Reduced duplication:** Avoid maintaining large collections of manually generated color values.

---

## 4. Understanding the Syntax

The general syntax follows this structure:

```css
color-function(
  from origin-color
  channel-1
  channel-2
  channel-3
  / alpha
);
```

The `from` keyword is what makes the color function relative.

### Syntax Components

| Component | Description |
| :--- | :--- |
| `color-function` | Defines the output color space. |
| `from` | Indicates that the color is relative. |
| `origin-color` | The source color used for the transformation. |
| `channel-1` | First output color channel. |
| `channel-2` | Second output color channel. |
| `channel-3` | Third output color channel. |
| `alpha` | Optional transparency channel. |

### Basic Structure

```css
hsl(from red h s l);
```

This produces the same color as the original `red`.

### Modified Structure

```css
hsl(from red h s calc(l - 20%));
```

This reduces the lightness of the original `red`.

### Transparency Structure

```css
rgb(from red r g b / 0.5);
```

This produces `red` with 50% opacity.

> **Important Distinction:** Relative color syntax does not require the original and output colors to use the same color space.
>
> ```css
> oklch(from #6366f1 l c h);
> ```
>
> The original color is specified in HEX, but the output uses OKLCH. The browser automatically converts the original color into the output color space before exposing the channel values.

---

## 5. Supported Color Functions

Relative color syntax is supported by the following modern CSS color functions:

| Function | Color Space | Channels |
| :--- | :--- | :--- |
| `rgb()` | RGB | `r`, `g`, `b` |
| `hsl()` | HSL | `h`, `s`, `l` |
| `hwb()` | HWB | `h`, `w`, `b` |
| `lab()` | CIELAB | `l`, `a`, `b` |
| `lch()` | CIELCH | `l`, `c`, `h` |
| `oklab()` | OKLAB | `l`, `a`, `b` |
| `oklch()` | OKLCH | `l`, `c`, `h` |
| `color()` | Various color spaces | Depends on color space |

### Examples

```css
rgb(from red r g b);
hsl(from red h s l);
hwb(from red h w b);
lab(from red l a b);
lch(from red l c h);
oklab(from red l a b);
oklch(from red l c h);
```

The `color()` function supports predefined color spaces such as:

* `srgb`
* `srgb-linear`
* `display-p3`
* `display-p3-linear`
* `a98-rgb`
* `prophoto-rgb`
* `rec2020`
* `xyz`
* `xyz-d50`
* `xyz-d65`

```css
color(from red display-p3 r g b);
```

---

## 6. Understanding Color Channels

Each color function exposes different channel variables. Understanding these channels is essential because they determine how a relative color behaves.

### RGB Channels

| Channel | Meaning |
| :--- | :--- |
| `r` | Red |
| `g` | Green |
| `b` | Blue |
| `alpha` | Transparency |

### HSL Channels

| Channel | Meaning |
| :--- | :--- |
| `h` | Hue |
| `s` | Saturation |
| `l` | Lightness |
| `alpha` | Transparency |

### HWB Channels

| Channel | Meaning |
| :--- | :--- |
| `h` | Hue |
| `w` | Whiteness |
| `b` | Blackness |
| `alpha` | Transparency |

### LAB and OKLAB Channels

| Channel | Meaning |
| :--- | :--- |
| `l` | Perceptual lightness |
| `a` | Green-to-red axis |
| `b` | Blue-to-yellow axis |
| `alpha` | Transparency |

### LCH and OKLCH Channels

| Channel | Meaning |
| :--- | :--- |
| `l` | Perceptual lightness |
| `c` | Chroma |
| `h` | Hue |
| `alpha` | Transparency |

### Important Channel Behavior

Channel values are converted into the output function's color space before they are exposed.

```css
hsl(from #6366f1 h s l);
```

The browser converts the HEX color to HSL and makes its hue, saturation, and lightness available—you do not need to calculate those values manually.

---

## 7. Working with RGB

RGB represents colors through three channels: **Red**, **Green**, and **Blue**. Relative RGB colors are useful when you want to preserve the original RGB channels and modify transparency or individual channel values.

### 7.1 Preserve the original color

```css
.element {
  color: rgb(from #6366f1 r g b);
}
```

### 7.2 Modify individual channels

```css
.element {
  background-color: rgb(from #6366f1 calc(r + 20) g b);
}
```

*Increases the red channel.*

### 7.3 Reverse RGB channels

```css
.element {
  background-color: rgb(from #ff6600 b g r);
}
```

*Uses the original blue channel as red, green as green, and red as blue.*

### 7.4 Generate grayscale

```css
.element {
  background-color: rgb(from var(--brand) r r r);
}
```

*Uses the original red channel for all three output channels. Note that this is a channel transformation, not a perceptually accurate grayscale conversion.*

### 7.5 Create transparency

```css
.element {
  background-color: rgb(from var(--brand) r g b / 0.25);
}
```

*Produces a 25% opaque version of the original color.*

### 7.6 Use percentage channels

```css
.element {
  background-color: rgb(from var(--brand) 80% g b);
}
```

*Sets the output red channel to 80%, while the other channels remain derived from the source.*

---

## 8. Working with HSL

HSL stands for **Hue**, **Saturation**, and **Lightness**, making it particularly useful for intuitive color manipulation.

### 8.1 Understanding HSL

* **Hue:** Represents the color angle on a color wheel (`0°` Red, `60°` Yellow, `120°` Green, `180°` Cyan, `240°` Blue, `300°` Magenta).
* **Saturation:** Controls the intensity of the color (`0%` no saturation, `100%` full saturation).
* **Lightness:** Controls how light or dark the color appears (`0%` black, `50%` normal hue at maximum saturation, `100%` white).

### 8.2 Preserve the original color

```css
.element {
  color: hsl(from var(--brand) h s l);
}
```

### 8.3 Generate lighter colors

```css
:root {
  --brand: #6366f1;
  --brand-light: hsl(from var(--brand) h s calc(l + 15%));
}
```

### 8.4 Generate darker colors

```css
:root {
  --brand-dark: hsl(from var(--brand) h s calc(l - 15%));
}
```

### 8.5 Reduce saturation

```css
.element {
  background: hsl(from var(--brand) h calc(s - 20%) l);
}
```

### 8.6 Increase saturation

```css
.element {
  background: hsl(from var(--brand) h calc(s + 15%) l);
}
```

### 8.7 Change hue

```css
.element {
  background: hsl(from var(--brand) calc(h + 30deg) s l);
}
```

### 8.8 Create complementary colors

```css
.element {
  background: hsl(from var(--brand) calc(h + 180deg) s l);
}
```

### 8.9 Create analogous colors

```css
:root {
  --analogous-one: hsl(from var(--brand) calc(h + 30deg) s l);
  --analogous-two: hsl(from var(--brand) calc(h - 30deg) s l);
}
```

### 8.10 Create monochromatic variations

```css
:root {
  --shade-1: hsl(from var(--brand) h s calc(l - 20%));
  --shade-2: hsl(from var(--brand) h s calc(l - 10%));
  --shade-3: var(--brand);
  --shade-4: hsl(from var(--brand) h s calc(l + 10%));
  --shade-5: hsl(from var(--brand) h s calc(l + 20%));
}
```

---

## 9. Working with HWB

HWB stands for **Hue**, **Whiteness**, and **Blackness**.

| Channel | Description |
| :--- | :--- |
| `Hue` | Base color angle |
| `Whiteness` | Amount of white mixed into the color |
| `Blackness` | Amount of black mixed into the color |

```css
/* Preserve the original color */
.element {
  color: hwb(from var(--brand) h w b);
}

/* Increase whiteness */
.element {
  background: hwb(from var(--brand) h calc(w + 15%) b);
}

/* Increase blackness */
.element {
  background: hwb(from var(--brand) h w calc(b + 15%));
}

/* Change hue */
.element {
  background: hwb(from var(--brand) calc(h + 180deg) w b);
}
```

HWB is useful for simple white and black adjustments, although HSL or OKLCH may be preferable for other color relationships.

---

## 10. Working with LAB and LCH

LAB and LCH are color spaces designed around human color perception.

### 10.1 LAB

LAB uses three channels: `l` (Lightness), `a` (Green-to-red axis), and `b` (Blue-to-yellow axis).

```css
/* Base */
.element {
  background: lab(from var(--brand) l a b);
}

/* Increase lightness */
.element {
  background: lab(from var(--brand) calc(l + 10%) a b);
}

/* Modify the green-to-red axis */
.element {
  background: lab(from var(--brand) l calc(a + 10) b);
}
```

### 10.2 LCH

LCH represents the LAB color space using cylindrical coordinates: `l` (Lightness), `c` (Chroma), and `h` (Hue).

```css
/* Base */
.element {
  background: lch(from var(--brand) l c h);
}

/* Increase lightness */
.element {
  background: lch(from var(--brand) calc(l + 10%) c h);
}

/* Reduce chroma */
.element {
  background: lch(from var(--brand) l calc(c * 0.7) h);
}

/* Rotate hue */
.element {
  background: lch(from var(--brand) l c calc(h + 30deg));
}
```

---

## 11. Working with OKLAB and OKLCH

OKLAB and OKLCH are modern color spaces designed to provide more perceptually uniform color adjustments, making them ideal for modern design systems.

### 11.1 Understanding OKLAB

| Channel | Description |
| :--- | :--- |
| `l` | Perceptual lightness |
| `a` | Green-to-red axis |
| `b` | Blue-to-yellow axis |

```css
.element {
  background: oklab(from var(--brand) l a b);
}
```

### 11.2 Understanding OKLCH

| Channel | Description |
| :--- | :--- |
| `l` | Lightness (lighter or darker) |
| `c` | Chroma (more or less vivid) |
| `h` | Hue (rotate around the hue wheel) |

### 11.3–11.11 Common OKLCH Transformations

```css
/* 11.3 Preserve the original color */
.original { background: oklch(from var(--brand) l c h); }

/* 11.4 Generate lighter colors */
.lighter { background: oklch(from var(--brand) calc(l + 0.1) c h); }

/* 11.5 Generate darker colors */
.darker { background: oklch(from var(--brand) calc(l - 0.1) c h); }

/* 11.6 Reduce chroma */
.less-vivid { background: oklch(from var(--brand) l calc(c * 0.7) h); }

/* 11.7 Increase chroma */
.more-vivid { background: oklch(from var(--brand) l calc(c * 1.2) h); }

/* 11.8 Rotate hue */
.rotated { background: oklch(from var(--brand) l c calc(h + 180deg)); }

/* 11.9 Generate a muted version */
.muted { background: oklch(from var(--brand) l calc(c * 0.3) h); }

/* 11.10 Generate a soft background */
.soft-bg { background: oklch(from var(--brand) 0.96 calc(c * 0.2) h); }

/* 11.11 Generate a strong foreground */
.strong-fg { color: oklch(from var(--brand) 0.35 c h); }
```

> **Important:** OKLCH is not an absolute guarantee of perceptual uniformity or in-gamut output. Extremely high chroma or altered lightness values can produce colors outside the target display gamut, which browsers may gamut-map.

---

## 12. Working with the `color()` Function

The `color()` function allows developers to work with predefined color spaces, providing access to wide-gamut RGB and XYZ color models.

### Basic Syntax

```css
color(
  from origin-color
  colorspace
  channel-1
  channel-2
  channel-3
  / alpha
);
```

### Examples

```css
/* sRGB */
.srgb { background: color(from var(--brand) srgb r g b); }

/* Display P3 */
.p3 { background: color(from var(--brand) display-p3 r g b); }

/* Linear sRGB */
.linear { background: color(from var(--brand) srgb-linear r g b); }

/* XYZ */
.xyz { background: color(from var(--brand) xyz-d65 x y z); }
```

---

## 13. Manipulating Alpha and Transparency

Every relative color function provides an `alpha` channel controlling transparency.

| Value | Meaning |
| :--- | :--- |
| `0` | Fully transparent |
| `0.25` | 25% opaque |
| `0.5` | 50% opaque |
| `0.75` | 75% opaque |
| `1` | Fully opaque |

```css
/* Preserve original opacity */
.preserve { background: rgb(from var(--brand) r g b / alpha); }

/* Set fixed opacity */
.fixed { background: rgb(from var(--brand) r g b / 0.5); }

/* Reduce opacity */
.reduced { background: rgb(from var(--brand) r g b / calc(alpha * 0.5)); }

/* Increase opacity */
.increased { background: rgb(from var(--brand) r g b / calc(alpha + 0.2)); }

/* Use a CSS variable */
:root { --opacity: 0.25; }
.variable { background: rgb(from var(--brand) r g b / var(--opacity)); }
```

> **Note:** The `alpha` channel belongs to the color itself. This differs from the CSS `opacity` property, which affects the entire rendered element, including its contents.

---

## 14. Using `calc()`

The `calc()` function allows mathematical operations on relative color channels:

```css
calc(l + 0.1)       /* Addition */
calc(l - 0.1)       /* Subtraction */
calc(c * 0.5)       /* Multiplication */
calc(c / 2)         /* Division */
calc(h + 30deg)     /* Hue rotation */
calc(alpha * 0.5)   /* Transparency adjustment */
```

### Important Considerations

* Use compatible units when performing mathematical operations.
* OKLCH lightness uses a normalized value (commonly `0` to `1`), while HSL lightness uses percentages (`0%` to `100%`).
* Hue is an angular value (`deg`, `rad`, `turn`).
* Chroma values are not percentages in the same way as HSL saturation.
* Do not assume that all channel values should be clamped manually to the same numerical range—their valid ranges depend on the color function.

---

## 15. Using CSS Custom Properties

CSS custom properties make relative colors reusable across multiple components from a single source token.

```css
:root {
  --primary: #6366f1;

  --primary-light: oklch(from var(--primary) calc(l + 0.15) c h);
  --primary-dark: oklch(from var(--primary) calc(l - 0.15) c h);
  --primary-muted: oklch(from var(--primary) l calc(c * 0.4) h);
  --primary-transparent: rgb(from var(--primary) r g b / 0.2);
}

.button {
  background-color: var(--primary);
  color: white;
}

.button:hover {
  background-color: var(--primary-dark);
}

.card {
  background-color: var(--primary-transparent);
}

.badge {
  color: var(--primary);
  background-color: var(--primary-muted);
}
```

**Benefits:** Centralized color management, reduced duplication, easier branding changes, consistent color relationships, and reusable color tokens.

---

## 16. Generating Color Variations

Relative colors can generate an entire tonal scale from a single source color:

```css
:root {
  --brand: #6366f1;

  --brand-100: oklch(from var(--brand) 0.95 calc(c * 0.2) h);
  --brand-200: oklch(from var(--brand) 0.88 calc(c * 0.4) h);
  --brand-300: oklch(from var(--brand) 0.78 c h);
  --brand-400: oklch(from var(--brand) 0.68 c h);
  --brand-500: var(--brand);
  --brand-600: oklch(from var(--brand) 0.48 c h);
  --brand-700: oklch(from var(--brand) 0.38 c h);
  --brand-800: oklch(from var(--brand) 0.28 c h);
  --brand-900: oklch(from var(--brand) 0.2 c h);
}
```

> This is a conceptual token scale, not a guarantee that every color will be perceptually balanced or accessible. Always inspect the resulting colors.

---

## 17. Creating Color Palettes

### 17.1 Monochromatic Palette

```css
:root {
  --base: #6366f1;
  --mono-1: oklch(from var(--base) 0.95 c h);
  --mono-2: oklch(from var(--base) 0.8 c h);
  --mono-3: oklch(from var(--base) 0.65 c h);
  --mono-4: oklch(from var(--base) 0.5 c h);
  --mono-5: oklch(from var(--base) 0.35 c h);
}
```

### 17.2 Complementary Palette

```css
:root {
  --base: #6366f1;
  --complementary: oklch(from var(--base) l c calc(h + 180deg));
}
```

### 17.3 Analogous Palette

```css
:root {
  --base: #6366f1;
  --analogous-1: oklch(from var(--base) l c calc(h - 30deg));
  --analogous-2: oklch(from var(--base) l c calc(h + 30deg));
}
```

### 17.4 Triadic Palette

```css
:root {
  --base: #6366f1;
  --triadic-1: oklch(from var(--base) l c calc(h + 120deg));
  --triadic-2: oklch(from var(--base) l c calc(h + 240deg));
}
```

### 17.5 Split-Complementary Palette

```css
:root {
  --base: #6366f1;
  --split-1: oklch(from var(--base) l c calc(h + 150deg));
  --split-2: oklch(from var(--base) l c calc(h + 210deg));
}
```

---

## 18. Creating Theme Systems

Relative colors simplify creating reusable light and dark themes from a shared brand hue:

```css
/* Light theme */
:root {
  --brand: #6366f1;
  --background: oklch(from var(--brand) 0.98 0.005 h);
  --surface: oklch(from var(--brand) 0.95 0.01 h);
  --border: oklch(from var(--brand) 0.85 0.02 h);
  --text: oklch(from var(--brand) 0.2 0.02 h);
}

/* Dark theme */
[data-theme="dark"] {
  --background: oklch(from var(--brand) 0.15 0.01 h);
  --surface: oklch(from var(--brand) 0.21 0.02 h);
  --border: oklch(from var(--brand) 0.35 0.025 h);
  --text: oklch(from var(--brand) 0.95 0.01 h);
}

/* Apply the theme */
body {
  background: var(--background);
  color: var(--text);
}

.card {
  background: var(--surface);
  border: 1px solid var(--border);
}
```

> **Important Design Consideration:** A dark theme should not simply invert the light theme. Background, surface, border, and text colors should be designed with appropriate contrast, visual hierarchy, and accessibility in mind.

---

## 19. Dynamic Gradients

```css
/* Linear gradient */
.hero-linear {
  background: linear-gradient(
    135deg,
    var(--brand),
    oklch(from var(--brand) calc(l - 0.2) c h)
  );
}

/* Radial gradient */
.hero-radial {
  background: radial-gradient(
    circle,
    var(--brand),
    oklch(from var(--brand) calc(l - 0.25) c h)
  );
}

/* Transparent gradient */
.hero-fade {
  background: linear-gradient(
    to right,
    rgb(from var(--brand) r g b / 0.8),
    rgb(from var(--brand) r g b / 0)
  );
}

/* Multi-color gradient */
.hero-multi {
  background: linear-gradient(
    135deg,
    var(--brand),
    oklch(from var(--brand) l c calc(h + 60deg)),
    oklch(from var(--brand) l c calc(h + 120deg))
  );
}
```

---

## 20. Practical Examples

### 20.1 Button Hover & Active States

```css
:root {
  --primary: #6366f1;
}

.button {
  background: var(--primary);
  color: white;
  transition: background-color 200ms ease;
}

.button:hover {
  background: oklch(from var(--primary) calc(l - 0.08) c h);
}

.button:active {
  background: oklch(from var(--primary) calc(l - 0.15) c h);
}
```

### 20.2 Card Background

```css
.card {
  background: oklch(from var(--primary) 0.97 calc(c * 0.15) h);
  border: 1px solid oklch(from var(--primary) 0.88 calc(c * 0.25) h);
}
```

### 20.3 Alert Colors

```css
:root {
  --success: #16a34a;
  --warning: #d97706;
  --danger: #dc2626;
}

.alert-success {
  color: var(--success);
  background: oklch(from var(--success) 0.95 calc(c * 0.2) h);
}

.alert-warning {
  color: var(--warning);
  background: oklch(from var(--warning) 0.95 calc(c * 0.2) h);
}

.alert-danger {
  color: var(--danger);
  background: oklch(from var(--danger) 0.95 calc(c * 0.2) h);
}
```

### 20.4 Input Focus State

```css
.input {
  border: 1px solid #d1d5db;
  outline: none;
}

.input:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgb(from var(--primary) r g b / 0.2);
}
```

### 20.5 Badge Variations

```css
.badge {
  --badge-color: #6366f1;
  color: var(--badge-color);
  background: oklch(from var(--badge-color) 0.95 calc(c * 0.2) h);
  border: 1px solid oklch(from var(--badge-color) 0.85 calc(c * 0.3) h);
}
```

### 20.6 Glassmorphism

```css
.glass-card {
  background: rgb(from var(--primary) r g b / 0.12);
  border: 1px solid rgb(from var(--primary) r g b / 0.2);
  backdrop-filter: blur(16px);
}
```

### 20.7 Shadows

```css
.card {
  box-shadow: 0 8px 24px rgb(from var(--primary) r g b / 0.15);
}
```

### 20.8 Navigation Active State

```css
.nav-link[aria-current="page"] {
  color: var(--primary);
  background: oklch(from var(--primary) 0.95 calc(c * 0.15) h);
}
```

---

## 21. Relative Colors vs `color-mix()`

Both relative color syntax and `color-mix()` allow developers to generate new colors from existing colors, but they solve different problems.

```css
/* Relative color syntax: direct channel manipulation */
.relative {
  background: oklch(from var(--brand) calc(l + 0.1) c h);
}

/* color-mix(): blends two or more colors */
.mixed {
  background: color-mix(in oklch, var(--brand), white 20%);
}
```

### Comparison

| Feature | Relative Colors | `color-mix()` |
| :--- | :--- | :--- |
| Modify individual channels | Yes | No direct channel access |
| Generate lighter colors | Yes | Yes |
| Generate darker colors | Yes | Yes |
| Change hue | Yes | Only via multi-color blending |
| Control chroma | Yes | Indirectly through mixing |
| Combine two colors | Not directly | Yes |
| Modify alpha | Yes | Yes |
| Create color relationships | Yes | Yes |

### Combining Both Features

```css
.element {
  background: color-mix(
    in oklch,
    oklch(from var(--brand) calc(l + 0.1) c h),
    white 20%
  );
}
```

---

## 22. Browser Support

CSS Relative Color Syntax is part of the **CSS Color Module Level 5** specification. Modern browsers have implemented relative color functionality, though support can vary depending on browser version and specific color functions.

> Do not assume that support for ordinary `oklch()` automatically means support for every relative color feature. Always check compatibility for the exact syntax you intend to use.

---

## 23. Feature Detection and Fallbacks

Use `@supports` to detect whether a browser supports relative color syntax and provide progressive enhancement fallbacks:

```css
:root {
  --brand: #6366f1;
  --brand-light: #818cf8;
}

.button {
  background: var(--brand);
}

.button:hover {
  background: var(--brand-light);
}

@supports (color: oklch(from red l c h)) {
  .button:hover {
    background: oklch(from var(--brand) calc(l - 0.08) c h);
  }
}
```

---

## 24. Accessibility Considerations

Relative color syntax does **not** automatically guarantee accessible colors. Generated colors must still be evaluated for contrast and readability:

* Maintain sufficient contrast between text and backgrounds.
* Do not communicate important information through color alone.
* Check hover, focus, active, disabled, and selected states independently.
* Test both light and dark themes.
* Consider users with color vision deficiencies.

### WCAG Contrast Reference

* **Normal text (WCAG AA):** At least `4.5:1` contrast ratio.
* **Large text (WCAG AA):** At least `3:1` contrast ratio.
* **UI components & graphical objects (WCAG 2.1 SC 1.4.11):** At least `3:1` contrast against adjacent colors.

---

## 25. Performance Considerations

Relative colors are native CSS expressions and do not require JavaScript to compute values:

* Prefer CSS custom properties for shared color tokens.
* Avoid unnecessarily complicated nested transformations.
* Use a consistent color space throughout a design system where appropriate.
* Avoid generating hundreds of redundant color declarations.

---

## 26. Best Practices

1. **Prefer OKLCH for perceptual adjustments:** `oklch(from var(--brand) calc(l + 0.1) c h)`
2. **Use RGB for transparency:** `rgb(from var(--brand) r g b / 0.2)`
3. **Keep a single source color:** Derive variants instead of duplicating values.
4. **Use semantic color tokens:** Prefer `--color-primary`, `--color-surface`, `--color-border` over raw scale names alone.
5. **Avoid extreme channel adjustments:** Large shifts can produce unexpected or out-of-gamut results.
6. **Test generated colors:** Visually inspect tokens across states and displays.
7. **Use feature detection when necessary:** Provide safe fallbacks via `@supports`.

---

## 27. Common Mistakes

* **Mistake 1 — Forgetting the `from` keyword:**
  * ❌ `hsl(var(--brand) h s l);`
  * ✅ `hsl(from var(--brand) h s l);`
* **Mistake 2 — Using the wrong channel names:**
  * ❌ `oklch(from var(--brand) r g b);`
  * ✅ `oklch(from var(--brand) l c h);`
* **Mistake 3 — Mixing incompatible units:**
  * ❌ `hsl(from red calc(h + 20%) s l);`
  * ✅ `hsl(from red calc(h + 20deg) s l);`
* **Mistake 4 — Confusing `alpha` with `opacity`:** `alpha` changes only the color's transparency; `opacity` affects the entire element and its children.
* **Mistake 5 — Assuming colors stay in-gamut:** Extreme channel math can push colors out of gamut, triggering browser gamut mapping.
* **Mistake 6 — Treating color spaces as interchangeable:** HSL lightness, LAB lightness, and OKLCH lightness use different scales and models.
* **Mistake 7 — Assuming generated colors are accessible:** Always verify contrast ratios manually.

---

## 28. Limitations

* Requires browser support for the specific relative color syntax being used.
* Extreme channel values can produce unexpected visual results.
* Perceptual color spaces still cannot eliminate all differences in human color perception.
* Out-of-gamut colors may be adjusted automatically by the browser.
* Does not replace a thoughtful color-token architecture or `color-mix()` when blending two distinct colors.

---

## 29. Complete Design System Example

### CSS

```css
/* =========================================
   DESIGN SYSTEM
========================================= */

:root {
  /* Base brand colors */
  --color-primary: #6366f1;
  --color-success: #16a34a;
  --color-danger: #dc2626;
  --color-warning: #d97706;

  /* Primary color variations */
  --primary-light: oklch(from var(--color-primary) 0.85 c h);
  --primary-dark: oklch(from var(--color-primary) 0.4 c h);
  --primary-muted: oklch(from var(--color-primary) l calc(c * 0.3) h);
  --primary-transparent: rgb(from var(--color-primary) r g b / 0.12);

  /* Light theme */
  --color-background: oklch(from var(--color-primary) 0.98 0.005 h);
  --color-surface: oklch(from var(--color-primary) 0.95 0.01 h);
  --color-border: oklch(from var(--color-primary) 0.87 0.015 h);
  --color-text: oklch(from var(--color-primary) 0.2 0.02 h);
}

/* =========================================
   DARK THEME
========================================= */

[data-theme="dark"] {
  --color-background: oklch(from var(--color-primary) 0.15 0.01 h);
  --color-surface: oklch(from var(--color-primary) 0.22 0.02 h);
  --color-border: oklch(from var(--color-primary) 0.35 0.025 h);
  --color-text: oklch(from var(--color-primary) 0.95 0.01 h);
}

/* =========================================
   GLOBAL STYLES
========================================= */

body {
  background: var(--color-background);
  color: var(--color-text);
}

/* =========================================
   COMPONENTS
========================================= */

.button {
  background: var(--color-primary);
  color: white;
  border: none;
  border-radius: 8px;
  padding: 12px 20px;
  transition: background 200ms ease;
}

.button:hover {
  background: oklch(from var(--color-primary) calc(l - 0.08) c h);
}

.button:active {
  background: oklch(from var(--color-primary) calc(l - 0.15) c h);
}

.card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 24px;
}

.input {
  background: var(--color-surface);
  color: var(--color-text);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 12px;
}

.input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px rgb(from var(--color-primary) r g b / 0.15);
}

.alert-success {
  color: var(--color-success);
  background: oklch(from var(--color-success) 0.95 calc(c * 0.2) h);
}

.alert-danger {
  color: var(--color-danger);
  background: oklch(from var(--color-danger) 0.95 calc(c * 0.2) h);
}

.badge {
  color: var(--color-primary);
  background: var(--primary-transparent);
  border-radius: 999px;
  padding: 4px 12px;
}

.hero {
  background: linear-gradient(
    135deg,
    var(--color-primary),
    oklch(from var(--color-primary) 0.35 c h)
  );
}
```

### Example HTML

```html
<div class="card">
  <h2>CSS Relative Colors</h2>
  <p>Generate dynamic colors using modern CSS.</p>
  <button class="button">Get Started</button>
  <span class="badge">Modern CSS</span>
</div>
```

---

## 30. Useful Resources

* **Official Documentation**
  * [MDN — Using Relative Colors](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors/Relative_colors)
  * [MDN — CSS `color()`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/color)
  * [MDN — CSS `oklch()`](https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch)
  * [MDN — CSS Color Guide](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors)
* **Specifications**
  * [W3C — CSS Color Module Level 5](https://drafts.csswg.org/css-color-5/)
  * [W3C — CSS Color Module Level 4](https://drafts.csswg.org/css-color-4/)
* **Browser & Implementation References**
  * [Chrome Developers — CSS Relative Color Syntax](https://developer.chrome.com/blog/css-relative-color-syntax)
  * [Can I Use — CSS Relative Color Syntax](https://caniuse.com/css-relative-colors)
* **Accessibility**
  * [WCAG 2.2 Guidelines](https://www.w3.org/TR/WCAG22/)
  * [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

---

## Conclusion

**CSS Relative Colors** provide a flexible and powerful way to build modern color systems. By deriving new colors from existing colors, developers can reduce duplicated values, maintain consistent color relationships, and create dynamic themes using native CSS.

### Key Takeaways

* The `from` keyword identifies the origin color.
* The output color function determines the color space.
* Channel variables expose the origin color's values in that output color space.
* `calc()` enables mathematical channel manipulation.
* `alpha` controls the color's transparency.
* CSS custom properties make relative colors reusable.
* **OKLCH** is particularly useful for perceptual color adjustments.
* `color-mix()` complements relative colors when blending is required.
* Feature detection (`@supports`) and fallbacks help ensure compatibility.
* Generated colors must still be tested for accessibility and visual quality.