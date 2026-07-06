"use server";

import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

const dataFile = path.join(process.cwd(), 'src', 'data', 'shareCollections.json');

export async function GET() {
  try {
    const content = await fs.readFile(dataFile, 'utf-8');
    const items = JSON.parse(content);
    return NextResponse.json(items);
  } catch (err) {
    console.error('Failed to read share collections', err);
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(req: Request) {
  const body = await req.json();
  const newItem = {
    id: Date.now().toString(),
    title: body.title ?? 'Untitled',
    imageUrl: body.imageUrl ?? '',
    description: body.description ?? '',
  };
  let items = [];
  try {
    const content = await fs.readFile(dataFile, 'utf-8');
    items = JSON.parse(content);
  } catch {}
  items.push(newItem);
  await fs.writeFile(dataFile, JSON.stringify(items, null, 2));
  return NextResponse.json(newItem, { status: 201 });
}
