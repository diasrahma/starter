import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';
import bcrypt from 'bcryptjs';

const dbPath = path.join(process.cwd(), 'data.db');
const db = new Database(dbPath);

export function initDb() {
  // Create settings table
  db.exec(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    )
  `);

  // Create users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      password TEXT,
      name TEXT
    )
  `);

  // Create activity log table
  db.exec(`
    CREATE TABLE IF NOT EXISTS activity_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp TEXT DEFAULT CURRENT_TIMESTAMP,
      user_name TEXT,
      action TEXT,
      details TEXT
    )
  `);
  
  // Set default theme if not exists
  const theme = db.prepare("SELECT value FROM settings WHERE key = 'theme'").get();
  if (!theme) {
    db.prepare("INSERT INTO settings (key, value) VALUES ('theme', 'default')").run();
  }
  
  // Auto-cleanup old logs (older than 30 days)
  db.exec(`DELETE FROM activity_log WHERE timestamp < datetime('now', '-30 days')`);
}

// Ensure DB is initialized
initDb();

// Helper types
export type User = {
  id: number;
  username: string;
  name: string;
};

// Settings
export function getSetting(key: string): string | null {
  const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key) as { value: string } | undefined;
  return row ? row.value : null;
}

export function setSetting(key: string, value: string) {
  db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').run(key, value);
}

export function getTheme(): string {
    return getSetting('theme') || 'default';
}

// Site Settings type
export interface SiteSettings {
    siteName: string;
    siteDescription: string;
    logo: string;
    favicon: string;
}

export function getSiteSettings(): SiteSettings {
    return {
        siteName: getSetting('siteName') || 'My Website',
        siteDescription: getSetting('siteDescription') || 'A Next.js powered website',
        logo: getSetting('logo') || '',
        favicon: getSetting('favicon') || '',
    };
}

export function saveSiteSettings(settings: Partial<SiteSettings>) {
    if (settings.siteName !== undefined) setSetting('siteName', settings.siteName);
    if (settings.siteDescription !== undefined) setSetting('siteDescription', settings.siteDescription);
    if (settings.logo !== undefined) setSetting('logo', settings.logo);
    if (settings.favicon !== undefined) setSetting('favicon', settings.favicon);
}

// User / Auth
export function getUserByUsername(username: string): (User & { password: string }) | undefined {
  return db.prepare('SELECT * FROM users WHERE username = ?').get(username) as (User & { password: string }) | undefined;
}

export function getUserById(id: number): User | undefined {
  return db.prepare('SELECT id, username, name FROM users WHERE id = ?').get(id) as User | undefined;
}

export function getAllUsers(): User[] {
  return db.prepare('SELECT id, username, name FROM users').all() as User[];
}

export async function createAdminUser(username: string, passwordPlain: string, name: string) {
    const existing = getUserByUsername(username);
    if (existing) throw new Error('User already exists');

    const hash = await bcrypt.hash(passwordPlain, 10);
    const stmt = db.prepare('INSERT INTO users (username, password, name) VALUES (?, ?, ?)');
    stmt.run(username, hash, name);
}

export function updateUser(id: number, username: string, name: string) {
    db.prepare('UPDATE users SET username = ?, name = ? WHERE id = ?').run(username, name, id);
}

export async function updateUserPassword(id: number, newPassword: string) {
    const hash = await bcrypt.hash(newPassword, 10);
    db.prepare('UPDATE users SET password = ? WHERE id = ?').run(hash, id);
}

export function isInstalled(): boolean {
    const installed = getSetting('installed');
    return installed === 'true';
}

export function completeInstall() {
    setSetting('installed', 'true');
}

// Theme Options
export function getThemeOptions(themeName: string): Record<string, string> {
    const raw = getSetting(`theme_options_${themeName}`);
    if (!raw) return {};
    try {
        return JSON.parse(raw);
    } catch {
        return {};
    }
}

export function saveThemeOptions(themeName: string, options: Record<string, string>) {
    setSetting(`theme_options_${themeName}`, JSON.stringify(options));
}

// Activity Log
export interface ActivityLogEntry {
    id: number;
    timestamp: string;
    user_name: string;
    action: string;
    details: string;
}

export function logActivity(userName: string, action: string, details: string = '') {
    db.prepare('INSERT INTO activity_log (user_name, action, details) VALUES (?, ?, ?)').run(userName, action, details);
}

export function getActivityLog(limit: number = 50): ActivityLogEntry[] {
    return db.prepare('SELECT * FROM activity_log ORDER BY timestamp DESC LIMIT ?').all(limit) as ActivityLogEntry[];
}

export default db;
