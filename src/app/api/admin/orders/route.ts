"use server";

import { promises as fs } from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

const dataFile = path.join(process.cwd(), 'src', 'data', 'orders.json');

// Get all orders (with filters)
export async function GET(req: Request) {
  const url = new URL(req.url);
  const from = url.searchParams.get('from');
  const to = url.searchParams.get('to');
  const status = url.searchParams.get('status');
  const search = url.searchParams.get('search');
  const whatsapp = url.searchParams.get('whatsapp');

  let orders = [] as any[];
  try {
    const content = await fs.readFile(dataFile, 'utf-8');
    orders = JSON.parse(content);
  } catch (err) {
    console.error('Failed to read orders data', err);
    return NextResponse.json([], { status: 200 });
  }

  // Filter by date
  if (from) {
    const fromDate = new Date(from);
    orders = orders.filter((o) => new Date(o.date) >= fromDate);
  }
  if (to) {
    const toDate = new Date(to);
    orders = orders.filter((o) => new Date(o.date) <= toDate);
  }

  // Filter by status
  if (status && status !== 'All') {
    orders = orders.filter((o) => o.status === status);
  }

  // Filter by search (name or phone)
  if (search) {
    const s = search.toLowerCase();
    orders = orders.filter(
      (o) =>
        o.customerName?.toLowerCase().includes(s) ||
        o.whatsapp?.includes(s) ||
        o.email?.toLowerCase().includes(s)
    );
  }

  // Filter by specific phone number (for Customer Dashboard tracking)
  if (whatsapp) {
    const cleanPhone = whatsapp.replace(/\D/g, '');
    orders = orders.filter((o) => {
      const orderPhone = o.whatsapp?.replace(/\D/g, '') || '';
      return orderPhone.includes(cleanPhone) || cleanPhone.includes(orderPhone);
    });
  }

  // Sort by date descending (latest first)
  orders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return NextResponse.json(orders);
}

// Create a new order
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const newOrder = {
      id: `AGR-${Date.now().toString().slice(-6)}`,
      customerName: body.customerName || 'Anonymous Guest',
      whatsapp: body.whatsapp || '',
      email: body.email || '',
      items: body.items || [],
      total: body.total || 0,
      status: body.status || 'Pending',
      date: new Date().toISOString(),
    };

    let orders = [] as any[];
    try {
      const content = await fs.readFile(dataFile, 'utf-8');
      orders = JSON.parse(content);
    } catch {}

    orders.push(newOrder);
    await fs.writeFile(dataFile, JSON.stringify(orders, null, 2));
    return NextResponse.json(newOrder, { status: 201 });
  } catch (err) {
    console.error('Failed to create order', err);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}

// Update order status/details
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { id, status } = body;
    if (!id) {
      return NextResponse.json({ error: 'Missing order ID' }, { status: 400 });
    }

    let orders = [] as any[];
    try {
      const content = await fs.readFile(dataFile, 'utf-8');
      orders = JSON.parse(content);
    } catch {}

    const index = orders.findIndex((o) => o.id === id);
    if (index === -1) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    if (status) {
      orders[index].status = status;
    }
    // Update other fields if supplied
    if (body.customerName) orders[index].customerName = body.customerName;
    if (body.whatsapp) orders[index].whatsapp = body.whatsapp;
    if (body.email) orders[index].email = body.email;

    await fs.writeFile(dataFile, JSON.stringify(orders, null, 2));
    return NextResponse.json(orders[index]);
  } catch (err) {
    console.error('Failed to update order', err);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}
