"use server";

import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

const dataFile = path.join(process.cwd(), 'src', 'data', 'shareCollections.json');

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const content = await fs.readFile(dataFile, 'utf-8');
    const items = JSON.parse(content);
    const item = items.find((i: any) => i.id === id);
    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }
    return NextResponse.json(item);
  } catch (err) {
    console.error('Failed to get share item', err);
    return NextResponse.json({ error: 'Failed to read share item' }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const body = await req.json();
    const content = await fs.readFile(dataFile, 'utf-8');
    const items = JSON.parse(content);
    const index = items.findIndex((i: any) => i.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    items[index] = { ...items[index], ...body, id }; // lock ID to path
    await fs.writeFile(dataFile, JSON.stringify(items, null, 2));
    return NextResponse.json(items[index]);
  } catch (err) {
    console.error('Failed to update share item', err);
    return NextResponse.json({ error: 'Failed to update share item' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  try {
    const content = await fs.readFile(dataFile, 'utf-8');
    const items = JSON.parse(content);
    const filtered = items.filter((i: any) => i.id !== id);
    await fs.writeFile(dataFile, JSON.stringify(filtered, null, 2));
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Failed to delete share item', err);
    return NextResponse.json({ error: 'Failed to delete share item' }, { status: 500 });
  }
}
