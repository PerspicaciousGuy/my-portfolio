import { THEME_KEY } from "./theme";

/**
 * Runs before first paint so a visitor on the day theme never sees a flash of
 * night. Kept as a string because it must execute before React hydrates.
 * `data-chosen` says the visitor picked a theme: without one the homepage is
 * light and the pixel pages are night.
 */
export const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem(${JSON.stringify(
  THEME_KEY,
)}),m=s||"night";if(s)document.documentElement.dataset.chosen="";var d=new Date();var h=d.getHours()+d.getMinutes()/60;var n=m==="night"||(m==="auto"&&(h<6.5||h>=18.5));var r=document.documentElement;r.classList.toggle("dark",n);r.style.colorScheme=n?"dark":"light"}catch(e){}})();`;
