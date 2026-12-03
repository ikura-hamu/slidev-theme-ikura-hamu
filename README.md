# @ikura-hamu/slidev-theme-ikura-hamu

![NPM Version](https://img.shields.io/npm/v/%40ikura-hamu%2Fslidev-theme-ikura-hamu)

A theme for [Slidev](https://github.com/slidevjs/slidev).

<!--
  Learn more about how to write a theme:
  https://sli.dev/guide/write-theme.html
--->

<!--
  run `npm run dev` to check out the slides for more details of how to start writing a theme
-->

<!--
  Put some screenshots here to demonstrate your theme

  Live demo: [...]
-->

## Install

Add the following frontmatter to your `slides.md`. Start Slidev then it will prompt you to install the theme automatically.

```yaml
---
theme: @ikura-hamu/slidev-theme-ikura-hamu
---
```

or

```sh
npm install @ikura-hamu/slidev-theme-ikura-hamu
```

Learn more about [how to use a theme](https://sli.dev/guide/theme-addon#use-theme).

## Create a new presentation

To create a Slidev project with this theme, use the companion creator package:

```sh
pnpm create @ikura-hamu/slidev-theme-ikura-hamu my-slides
```

See [`@ikura-hamu/create-slidev-theme-ikura-hamu`](./packages/create-slidev-theme-ikura-hamu/README.md) for npm, Yarn, and Bun usage.

## Examples

- [Light Theme](./examples/light/README.md)
- [Dark Theme](./examples/dark/README.md)

## Layouts

This theme provides the following layouts:

> TODO:

## Components

This theme provides the following components:

- `MyIcon` displays the theme avatar.
- `MyCustomIcon` renders an icon with custom text.
- `OverlayBox` places slide content at a position in canvas pixels. Set `y` and `width`, and optionally `x`, `height`, and `z`.

```md
<OverlayBox :x="40" :y="320" :width="400" v-click>

**A note that appears on click**

</OverlayBox>
```

## Slide colors

Use `text-slide-primary` for headings and links and `bg-slide-accent` for highlights. The theme uses blue for the primary color and pale yellow for the accent. White and dark navy swap roles as the background and text colors in light and dark modes.

The older `slide-secondary` color name resolves to the primary color by default.

## Style helpers

- `ikura-card` adds a bordered, rounded surface around content.
- `ikura-figure` groups a figure and a caption. Use `figcaption` or `ikura-caption` for the caption.
- `ikura-code-scroll` caps the height of nested code blocks at `12em` and enables scrolling. Set `--ikura-code-max` on the wrapper to choose another height.
- `ikura-code-sm` sets nested code blocks to 15px.
- `ikura-strong-color` uses the primary color for bold text in paragraphs, lists, and table cells.

## Contributing

- `pnpm install`
- `pnpm run dev` to start theme preview of `example.md`
- Edit the `example.md` and style to see the changes
- `pnpm run export` to generate the preview PDF
- `pnpm run screenshot` to generate the preview PNG
