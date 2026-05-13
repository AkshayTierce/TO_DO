import connectDB from "@/libs/mongodb";
import Topic from "@/models/topic";
import { NextResponse } from "next/server";

export async function PUT(request, { params }) {
    const { id } = await params;
    const { title, description } = await request.json();
    try {
        await connectDB();
        const updatedTopic = await Topic.findByIdAndUpdate(id, { title, description }, { new: true });
        return NextResponse.json(updatedTopic, { status: 200 });
    } catch (error) {
        return NextResponse.json({message: error.message}, { status: 500 });
    }
}

export async function GET(request, { params }) {
    const { id } = await params;
    try {
        await connectDB();
        const topic = await Topic.findById(id);
        return NextResponse.json(topic, { status: 200 });
    } catch (error) {
        return NextResponse.json({message: error.message}, { status: 500 });
    }
}