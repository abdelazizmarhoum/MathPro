import { Injectable, Renderer2, RendererFactory2 } from '@angular/core';

const DARK_KEY = 'app-dark-mode';

@Injectable({ providedIn: 'root' })
export class ThemeService {
    private renderer: Renderer2;
    isDark = false;

    constructor(rf: RendererFactory2) {
        this.renderer = rf.createRenderer(null, null);
        const saved = localStorage.getItem(DARK_KEY);
        if (saved !== null) {
            this.isDark = saved === 'true';
        } else {
            // Respect system preference on first run
            this.isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        this.apply();
    }

    toggle() {
        this.isDark = !this.isDark;
        localStorage.setItem(DARK_KEY, String(this.isDark));
        this.apply();
    }

    setDark(val: boolean) {
        this.isDark = val;
        localStorage.setItem(DARK_KEY, String(val));
        this.apply();
    }

    private apply() {
        if (this.isDark) {
            this.renderer.addClass(document.body, 'dark');
        } else {
            this.renderer.removeClass(document.body, 'dark');
        }
    }
}
