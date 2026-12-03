import { defineConfig } from "unocss";

export default defineConfig({
  theme: {
    colors: {
      primary: {
        DEFAULT: "var(--ikura-slide-primary)",
        base: "var(--ikura-slide-primary)",
        light: "var(--ikura-slide-secondary)",
      },

      slide: {
        primary: "var(--ikura-slide-primary)",
        accent: "var(--ikura-slide-accent)",
        background: "var(--ikura-slide-background)",
        text: "var(--ikura-slide-text)",
        inverse: "var(--ikura-slide-inverse)", // Light neutral for text on blue
        // Compatibility alias
        secondary: "var(--ikura-slide-secondary)",
      },
    },
    fontSize: {
      sm: ["20px", "1.5"],
      md: ["24px", "1.5"],
      lg: ["28px", "1.5"],
    },
    boxShadow: {
      slide: "var(--ikura-shadow-slide)",
      card: "var(--ikura-shadow-card)",
    },

    borderRadius: {
      slide: "24px",
      card: "18px",
    },
  },
});
