export const themeKey = 'portfolio-theme';

export const themeScript = `try{var s=localStorage.getItem('${themeKey}');document.documentElement.classList.toggle('dark',s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches)}catch(e){}`;
