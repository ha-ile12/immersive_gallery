module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Gallery Noir Palette
        primary: "#0A0A0A", // Gallery wall depth
        secondary: "#1A1A1A", // Surface elevation
        accent: "#D4AF37", // Premium gold moments
        background: "#F8F8F8", // Artwork spotlight
        surface: "#2A2A2A", // Interactive elements
        
        // Text colors
        'text-primary': "#FFFFFF", // High contrast reading
        'text-secondary': "#B8B8B8", // Supporting information
        
        // Status colors
        success: "#4CAF50", // green-500
        warning: "#FF9800", // orange-500
        error: "#F44336", // red-500
        
        // Extended palette for variations
        'primary-light': "#1A1A1A", // secondary equivalent
        'accent-light': "#E6C547", // lighter gold
        'accent-dark': "#B8941F", // darker gold
        
        // Opacity variations
        'white-10': "rgba(255, 255, 255, 0.1)",
        'white-20': "rgba(255, 255, 255, 0.2)",
        'black-15': "rgba(0, 0, 0, 0.15)",
        'black-25': "rgba(0, 0, 0, 0.25)",
        'black-90': "rgba(0, 0, 0, 0.9)",
      },
      
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
        'sans': ['Inter', 'sans-serif'], // Default sans
        'serif': ['Playfair Display', 'serif'], // Default serif
      },
      
      fontSize: {
        'hero': ['4rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display': ['3rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'headline': ['2rem', { lineHeight: '1.3' }],
        'subheading': ['1.25rem', { lineHeight: '1.4' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'caption': ['0.875rem', { lineHeight: '1.5' }],
        'micro': ['0.75rem', { lineHeight: '1.4' }],
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
        'gallery': '5rem', // Standard gallery spacing
      },
      
      boxShadow: {
        'gallery': '0 4px 20px rgba(0, 0, 0, 0.15)',
        'gallery-modal': '0 25px 50px rgba(0, 0, 0, 0.25)',
        'gallery-hover': '0 8px 30px rgba(0, 0, 0, 0.2)',
      },
      
      backdropBlur: {
        'gallery': '8px',
      },
      
      transitionDuration: {
        '400': '400ms',
      },
      
      transitionTimingFunction: {
        'gallery': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      
      animation: {
        'fade-in': 'fadeIn 300ms ease-out',
        'slide-up': 'slideUp 400ms ease-out',
        'modal-appear': 'modalAppear 400ms ease-out',
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        modalAppear: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      
      borderRadius: {
        'sm': '2px', // Minimal gallery-appropriate radius
      },
      
      maxWidth: {
        'gallery': '1400px', // Max width for gallery content
      },
      
      zIndex: {
        'modal': '50',
        'overlay': '40',
        'dropdown': '30',
      },
    },
  },
  plugins: [],
}