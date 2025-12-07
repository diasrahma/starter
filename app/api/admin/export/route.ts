import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
    try {
        // Get all settings from database
        const settings = db.prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
        
        // Convert to object
        const settingsObj: Record<string, string> = {};
        for (const row of settings) {
            settingsObj[row.key] = row.value;
        }
        
        // Create export data with metadata
        const exportData = {
            exportedAt: new Date().toISOString(),
            version: '1.0',
            settings: settingsObj,
        };
        
        return new NextResponse(JSON.stringify(exportData, null, 2), {
            headers: {
                'Content-Type': 'application/json',
                'Content-Disposition': `attachment; filename="settings-backup-${Date.now()}.json"`,
            },
        });
    } catch (error) {
        console.error('Export error:', error);
        return NextResponse.json({ error: 'Export failed' }, { status: 500 });
    }
}
