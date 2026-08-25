/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
      extend: {
        "colors": {
                "surface": "#131313",
                "surface-dim": "#131313",
                "surface-bright": "#3a3939",
                "surface-container-lowest": "#0e0e0e",
                "surface-container-low": "#1c1b1b",
                "surface-container": "#202020",
                "surface-container-high": "#2b2a2a",
                "surface-container-highest": "#363535",
                "primary": "#ffffff",
                "on-primary": "#303030",
                "primary-container": "#e2e2e2",
                "on-primary-container": "#484848",
                "secondary": "#cbcbc4",
                "on-secondary": "#32322d",
                "secondary-container": "#494943",
                "on-secondary-container": "#e7e7df",
                "tertiary": "#cbcbc4",
                "on-tertiary": "#32322d",
                "tertiary-container": "#494943",
                "on-tertiary-container": "#e7e7df",
                "error": "#ffb4ab",
                "on-error": "#690005",
                "error-container": "#93000a",
                "on-error-container": "#ffdad6",
                "background": "#131313",
                "on-background": "#e5e2e1",
                "on-surface": "#e5e2e1",
                "on-surface-variant": "#c9c6c5",
                "outline": "#92908f",
                "outline-variant": "#484646",
                "inverse-surface": "#e5e2e1",
                "inverse-on-surface": "#303030",
                "inverse-primary": "#5e5e5e"
        },
        "borderRadius": {
                "DEFAULT": "0.125rem",
                "lg": "0.25rem",
                "xl": "0.5rem",
                "full": "0.75rem"
        },
        "spacing": {
                "gutter": "16px",
                "section-margin": "40px",
                "component-gap-md": "12px",
                "container-padding": "24px",
                "unit": "4px",
                "component-gap-sm": "8px"
        },
        "fontFamily": {
                "body-sm": [
                        "Inter"
                ],
                "headline-lg": [
                        "Hanken Grotesk"
                ],
                "label-sm": [
                        "Inter"
                ],
                "body-lg": [
                        "Inter"
                ],
                "headline-md": [
                        "Hanken Grotesk"
                ],
                "headline-lg-mobile": [
                        "Hanken Grotesk"
                ],
                "label-mono": [
                        "JetBrains Mono"
                ],
                "body-md": [
                        "Inter"
                ],
                "display-lg": [
                        "Hanken Grotesk"
                ]
        },
        "fontSize": {
                "body-sm": [
                        "14px",
                        {
                                "lineHeight": "1.5",
                                "fontWeight": "400"
                        }
                ],
                "headline-lg": [
                        "32px",
                        {
                                "lineHeight": "1.2",
                                "fontWeight": "600"
                        }
                ],
                "label-sm": [
                        "12px",
                        {
                                "lineHeight": "1",
                                "fontWeight": "600"
                        }
                ],
                "body-lg": [
                        "18px",
                        {
                                "lineHeight": "1.6",
                                "fontWeight": "400"
                        }
                ],
                "headline-md": [
                        "24px",
                        {
                                "lineHeight": "1.3",
                                "fontWeight": "600"
                        }
                ],
                "headline-lg-mobile": [
                        "24px",
                        {
                                "lineHeight": "1.2",
                                "fontWeight": "600"
                        }
                ],
                "label-mono": [
                        "13px",
                        {
                                "lineHeight": "1",
                                "letterSpacing": "0.02em",
                                "fontWeight": "500"
                        }
                ],
                "body-md": [
                        "16px",
                        {
                                "lineHeight": "1.5",
                                "fontWeight": "400"
                        }
                ],
                "display-lg": [
                        "48px",
                        {
                                "lineHeight": "1.1",
                                "letterSpacing": "-0.02em",
                                "fontWeight": "700"
                        }
                ]
        }
},
    },
  }
