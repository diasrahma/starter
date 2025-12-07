import { NextRequest, NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

// Security: Allowed file types and max size
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml', 'image/x-icon'];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;
        
        if (!file) {
            return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
        }

        // Validate file type
        if (!ALLOWED_TYPES.includes(file.type)) {
            return NextResponse.json({ 
                error: 'Invalid file type. Allowed: JPEG, PNG, GIF, WebP, SVG, ICO' 
            }, { status: 400 });
        }

        // Validate file size
        if (file.size > MAX_SIZE) {
            return NextResponse.json({ 
                error: 'File too large. Maximum size: 5MB' 
            }, { status: 400 });
        }

        // Sanitize filename - only allow alphanumeric and basic chars
        const originalName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
        const ext = path.extname(originalName).toLowerCase();
        
        // Validate extension matches content type
        const validExtensions: Record<string, string[]> = {
            'image/jpeg': ['.jpg', '.jpeg'],
            'image/png': ['.png'],
            'image/gif': ['.gif'],
            'image/webp': ['.webp'],
            'image/svg+xml': ['.svg'],
            'image/x-icon': ['.ico'],
        };
        
        if (!validExtensions[file.type]?.includes(ext)) {
            return NextResponse.json({ 
                error: 'File extension does not match content type' 
            }, { status: 400 });
        }

        // Ensure uploads directory exists
        const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
        await mkdir(uploadsDir, { recursive: true });

        // Generate unique filename
        const timestamp = Date.now();
        const randomStr = Math.random().toString(36).substring(2, 8);
        const filename = `${timestamp}_${randomStr}${ext}`;
        const filepath = path.join(uploadsDir, filename);

        // Write file
        const bytes = await file.arrayBuffer();
        const buffer = Buffer.from(bytes);
        await writeFile(filepath, buffer);

        // Return public URL
        const publicUrl = `/uploads/${filename}`;
        return NextResponse.json({ url: publicUrl });
    } catch (error) {
        console.error('Upload error:', error);
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
    }
}
