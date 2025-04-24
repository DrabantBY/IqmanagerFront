const colors = require('tailwindcss/colors');

module.exports = {
  mode: 'jit',
  content: [
    './components/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'media',
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    aspectRatio: {
      auto: 'auto',
      square: '1 / 1',
      video: '16 / 9',
      1: '1',
      2: '2',
      3: '3',
      4: '4',
      5: '5',
      6: '6',
      7: '7',
      8: '8',
      9: '9',
      10: '10',
      11: '11',
      12: '12',
      13: '13',
      14: '14',
      15: '15',
      16: '16',
    },
    screens: {
      '2xl': '1350px',
      xl: '1170px',
      lg: '990px',
      md: '750px',
      sm: '350px',
    },
    extend: {
      maxWidth: {
        '8xl': '1416px',
      },
      screens: {
        '8xl': '1416px',
      },
      backgroundImage: {
        iqGradient: 'linear-gradient(180deg, #A18BFF 0%, #7A58FB 100%)',
      },
      borderRadius: {
        iqXS: '15px',
        iqS: '20px',
        iqM: '30px',
        iqL: '40px',
        iqXL: '60px',
        iqXXL: '100px',
      },
      boxShadow: {
        iqShadow: '0px 0px 10px 0px rgba(27, 11, 59, 0.20)',
      },
      colors: {
        'light-peach': '#ffecd9',
        peach: '#ee786e',
        sand: '#fceeb5',
        iqPurple: '#1B0B3B',
        iqShadow: '#2E1D50',
        iqDarkGray: '#404040',
        iqGray: '#CCCCCC',
        iqBg: '#F5F2F2',
        iqBlue: '#49C4F1',
        iqGreen: ' #27D6AB',
        iqLightGreen: '#92FBE1',
        iqRed: '#E72324',
        iqYellow: '#FFCF60',
        iqGradientColor: '#A18BFF',
        iqDarkGradientColor: '#7A58FB',
        gradient: 'linear-gradient(180deg, #A18BFF 0%, #7A58FB 100%)',

        // Redesigned colors
        iqBlueColor: '#0F18A7',
        iqLightBlueColor: '#92A2FF',
        iqGreenColor: '#B6E01E',
        iqSectionBgColor: '#EBEFFF',
        iqAccentColor: '#B6E01E',
      },
      keyframes: {
        popup: {
          '0%': {
            transform: 'translateY(-20px)',
          },
          '100%': {
            transform: 'translateY(0px)',
          },
        },
        fadein: {
          '0%': {
            opacity: 0,
            transform: 'scale(0.99)',
          },
          '100%': {
            opacity: 1,
            transform: 'scale(1)',
          },
        },
        slideFromRight: {
          '0%': {
            transform: 'translateX(100%)',
          },
          '100%': {
            transform: 'translateX(0)',
          },
        },
      },
      animation: {
        popup: 'popup 0.15s ease',
        fadein: 'fadein 0.15s ease',
        slideFromRight: 'slideFromRight 0.5s ease',
      },
    },
    fontFamily: {
      sans: ['interregular', 'Inter', 'sans'],
      inter: ['Inter', 'sans'],
      montserrat: ['Montserrat', 'sans'],
      qanelas: ['Qanelas', 'sans-serif'],
      interTight: ['Inter Tight', 'sans-serif'],
    },
  },
  variants: {
    extend: {
      backgroundImage: ['hover', 'focus'],
      gradientColorStops: ['active', 'hover', 'focus'],
    },
  },
};
