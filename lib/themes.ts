import fs from 'fs';
import path from 'path';

export interface ThemeInfo {
    name: string;
    displayName: string;
    path: string;
    preview: string | null;
    hasOptions: boolean;
}

export interface ThemeOptionSchema {
    type: 'color' | 'select' | 'text';
    label: string;
    default: string;
    options?: string[];
}

export interface ThemeOptionsConfig {
    [key: string]: ThemeOptionSchema;
}

/**
 * Scans the components/themes directory and returns a list of available themes.
 * Each theme must have a layout.tsx file to be considered valid.
 */
export function getAvailableThemes(): ThemeInfo[] {
    const themesDir = path.join(process.cwd(), 'components', 'themes');
    
    if (!fs.existsSync(themesDir)) {
        return [];
    }

    const entries = fs.readdirSync(themesDir, { withFileTypes: true });
    const themes: ThemeInfo[] = [];

    for (const entry of entries) {
        if (entry.isDirectory()) {
            const layoutPath = path.join(themesDir, entry.name, 'layout.tsx');
            if (fs.existsSync(layoutPath)) {
                const previewPath = path.join(themesDir, entry.name, 'preview.png');
                const optionsPath = path.join(themesDir, entry.name, 'options.json');
                
                themes.push({
                    name: entry.name,
                    displayName: entry.name.charAt(0).toUpperCase() + entry.name.slice(1).replace(/-/g, ' '),
                    path: `@/components/themes/${entry.name}/layout`,
                    preview: fs.existsSync(previewPath) ? `/api/themes/${entry.name}/preview` : null,
                    hasOptions: fs.existsSync(optionsPath),
                });
            }
        }
    }

    return themes;
}

/**
 * Get theme options schema from options.json
 */
export function getThemeOptionsSchema(themeName: string): ThemeOptionsConfig | null {
    const optionsPath = path.join(process.cwd(), 'components', 'themes', themeName, 'options.json');
    
    if (!fs.existsSync(optionsPath)) {
        return null;
    }

    try {
        const content = fs.readFileSync(optionsPath, 'utf-8');
        return JSON.parse(content);
    } catch {
        return null;
    }
}
