import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ name: string }> }
) {
    const { name } = await params;
    const previewPath = path.join(process.cwd(), 'components', 'themes', name, 'preview.png');
    
    if (!fs.existsSync(previewPath)) {
        return new NextResponse('Not found', { status: 404 });
    }

    const file = fs.readFileSync(previewPath);
    
    return new NextResponse(file, {
        headers: {
            'Content-Type': 'image/png',
            'Cache-Control': 'public, max-age=31536000',
        },
    });
}
