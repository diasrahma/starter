import { NextRequest, NextResponse } from 'next/server';
import { setSetting } from '@/lib/db';

interface ImportData {
    version?: string;
    settings: Record<string, string>;
}

export async function POST(request: NextRequest) {
    try {
        const data: ImportData = await request.json();
        
        if (!data.settings || typeof data.settings !== 'object') {
            return NextResponse.json({ error: 'Invalid import data format' }, { status: 400 });
        }
        
        // Import each setting
        let imported = 0;
        const skipped: string[] = [];
        
        // List of protected settings that should not be imported
        const protectedKeys = ['installed'];
        
        for (const [key, value] of Object.entries(data.settings)) {
            if (protectedKeys.includes(key)) {
                skipped.push(key);
                continue;
            }
            
            if (typeof value === 'string') {
                setSetting(key, value);
                imported++;
            }
        }
        
        return NextResponse.json({ 
            success: true, 
            message: `Imported ${imported} settings`,
            skipped: skipped.length > 0 ? skipped : undefined,
        });
    } catch (error) {
        console.error('Import error:', error);
        return NextResponse.json({ error: 'Import failed' }, { status: 500 });
    }
}
