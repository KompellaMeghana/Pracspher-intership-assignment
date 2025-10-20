import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../../auth/[...nextauth]/route";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// Helper to validate and convert ID strings to MongoDB ObjectId
const getValidObjectId = (id: string) => {
    if (!ObjectId.isValid(id)) {
        return null;
    }
    return new ObjectId(id);
}

// =================================================================
// GET: Fetch a specific task by ID (Added from previous fix)
// =================================================================
export async function GET(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const taskId = getValidObjectId(params.id);
    const userIdObjectId = getValidObjectId(session.user.id);
    
    if (!taskId || !userIdObjectId) {
      return NextResponse.json({ message: "Invalid ID format" }, { status: 400 });
    }
    
    const client = await clientPromise;
    const db = client.db("pracsphere");

    const task = await db.collection("tasks").findOne({
      _id: taskId,
      userId: userIdObjectId,
    });

    if (!task) {
      return NextResponse.json({ message: "Task not found or not owned by user" }, { status: 404 });
    }

    return NextResponse.json({
        ...task, 
        _id: task._id.toString(),
        userId: task.userId.toString(),
    });
  } catch (error) {
    console.error("GET /api/tasks/:id Error:", error);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}

// =================================================================
// PATCH: Update specific fields (Used by TaskManager.tsx for status toggle)
// NOTE: PATCH is generally preferred for partial updates.
// =================================================================
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const taskId = getValidObjectId(params.id);
    const userIdObjectId = getValidObjectId(session.user.id);
    
    if (!taskId || !userIdObjectId) {
      return NextResponse.json({ message: "Invalid ID format" }, { status: 400 });
    }
    
    const body = await request.json();
    
    // Build the set object for fields received
    const updateFields: Record<string, any> = {};
    if (body.title !== undefined) updateFields.title = body.title;
    if (body.description !== undefined) updateFields.description = body.description;
    if (body.status !== undefined) updateFields.status = body.status;
    // Handle dueDate, converting to Date if provided
    if (body.dueDate !== undefined) updateFields.dueDate = body.dueDate ? new Date(body.dueDate) : null;
    
    if (Object.keys(updateFields).length === 0) {
        return NextResponse.json({ message: "No fields to update provided" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("pracsphere");

    const result = await db.collection("tasks").updateOne(
      { _id: taskId, userId: userIdObjectId },
      { $set: updateFields }
    );
    
    if (result.matchedCount === 0) {
        return NextResponse.json({ message: "Task not found or not owned by user" }, { status: 404 });
    }

    return NextResponse.json({ message: "Task updated" });
  } catch (error) {
    console.error("PATCH /api/tasks/:id Error:", error);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}

// =================================================================
// PUT: Update all fields (Kept for completeness, though PATCH is more common)
// NOTE: You can remove this if you only plan to use PATCH for updates.
// =================================================================
export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const taskId = getValidObjectId(params.id);
    const userIdObjectId = getValidObjectId(session.user.id);
    
    if (!taskId || !userIdObjectId) {
      return NextResponse.json({ message: "Invalid ID format" }, { status: 400 });
    }
    
    // PUT requires all fields, so we expect them to be in the request
    const { title, description, status, dueDate } = await request.json();
    
    if (!title || !status) {
        return NextResponse.json({ message: "Title and status are required for PUT" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db("pracsphere");

    const result = await db.collection("tasks").updateOne(
      { _id: taskId, userId: userIdObjectId },
      { $set: { 
          title, 
          description: description || "", 
          status, 
          dueDate: dueDate ? new Date(dueDate) : null // Ensure all fields are set
      }}
    );
    
    if (result.matchedCount === 0) {
        return NextResponse.json({ message: "Task not found or not owned by user" }, { status: 404 });
    }

    return NextResponse.json({ message: "Task updated via PUT" });
  } catch (error) {
    console.error("PUT /api/tasks/:id Error:", error);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}

// =================================================================
// DELETE: Delete a specific task (Your existing logic)
// =================================================================
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const taskId = getValidObjectId(params.id);
    const userIdObjectId = getValidObjectId(session.user.id);
    
    if (!taskId || !userIdObjectId) {
      return NextResponse.json({ message: "Invalid ID format" }, { status: 400 });
    }
    
    const client = await clientPromise;
    const db = client.db("pracsphere");

    const result = await db.collection("tasks").deleteOne({
      _id: taskId,
      userId: userIdObjectId,
    });

    if (result.deletedCount === 0) {
      return NextResponse.json({ message: "Task not found or not owned by user" }, { status: 404 });
    }

    return NextResponse.json({ message: "Task deleted" });
  } catch (error) {
    console.error("DELETE /api/tasks/:id Error:", error);
    return NextResponse.json({ message: "Server Error" }, { status: 500 });
  }
}