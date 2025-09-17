"use server";
import { Templates } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { prisma } from "prisma";

// Helper type for partial template updates
type TemplateUpdate = Partial<
  Omit<Templates, "id" | "createdAt" | "updatedAt">
>;

// Create a Template
export async function createTemplate(formData: FormData) {
  try {
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const imageUrl = formData.get("imageUrl") as string;
    const content = formData.get("content") as string;
    const source = formData.get("source") as string;
    const category = formData.get("category") as string;
    const price = parseFloat(formData.get("price") as string);

    const newTemplate = await prisma.templates.create({
      data: {
        title,
        description,
        imageUrl,
        content,
        source,
        category,
        price,
      },
    });

    revalidatePath("/templates"); // Revalidate the templates list route
    return { success: true, data: newTemplate };
  } catch (error: any) {
    console.error("Error creating template:", error);
    return {
      success: false,
      error: error.message || "Failed to create template",
    };
  }
}

// Get Template Preview by ID (for draft viewing, doesn't require publishing)
export async function getTemplatePreview(id: string) {
  try {
    const template = await prisma.templates.findUnique({
      where: { id },
    });

    if (!template) {
      return { success: false, error: "Template not found" };
    }

    return { success: true, data: template };
  } catch (error: any) {
    console.error("Error getting template preview:", error);
    return {
      success: false,
      error: error.message || "Failed to get template preview",
    };
  }
}

// Update Template
export async function updateTemplate(id: string, data: TemplateUpdate) {
  try {
    const updatedTemplate = await prisma.templates.update({
      where: { id },
      data: data,
    });

    revalidatePath(`/templates/${id}`); // Revalidate the specific template page
    revalidatePath("/templates"); // Revalidate the templates list route

    return { success: true, data: updatedTemplate };
  } catch (error: any) {
    console.error("Error updating template:", error);
    return {
      success: false,
      error: error.message || "Failed to update template",
    };
  }
}

// Delete Template
export async function deleteTemplate(id: string) {
  try {
    await prisma.templates.delete({
      where: { id },
    });

    revalidatePath("/templates"); // Revalidate the templates list route
    return { success: true };
  } catch (error: any) {
    console.error("Error deleting template:", error);
    return {
      success: false,
      error: error.message || "Failed to delete template",
    };
  }
}

// Purchase Template (Hypothetical - needs payment gateway integration)
export async function purchaseTemplate(templateId: string, userId: string) {
  // Add userId
  try {
    // 1. Verify template exists and is published
    const template = await prisma.templates.findUnique({
      where: { id: templateId, isPublished: true },
    });

    if (!template) {
      return {
        success: false,
        error: "Template not found or not available for purchase.",
      };
    }

    // 2.  **Crucially: Integrate with a payment gateway (Stripe, PayPal, etc.)**
    //     This is a placeholder for the actual payment processing.
    //     You would send the `template.price` to the payment gateway and
    //     handle the payment confirmation.

    const paymentSuccessful = true; // Replace with actual payment gateway result

    if (!paymentSuccessful) {
      return { success: false, error: "Payment failed." };
    }

    // 3. Record the purchase (e.g., in a separate `Purchases` table)
    //  This is crucial for tracking who bought what.
    // await prisma.purchases.create({
    //   data: {
    //     templateId: templateId,
    //     userId: userId, // Link to the user who purchased
    //     price: template.price,
    //     // Add other purchase details (date, etc.)
    //   },
    // });

    // 4.  Potentially grant access to the template content (e.g., update user permissions)

    return { success: true, message: "Template purchased successfully!" };
  } catch (error: any) {
    console.error("Error purchasing template:", error);
    return {
      success: false,
      error: error.message || "Failed to purchase template",
    };
  }
}

export async function publishTemplate(id: string) {
  try {
    const updatedTemplate = await prisma.templates.update({
      where: { id },
      data: {
        isDraft: false,
        isPublished: true,
        publishedAt: new Date(),
      },
    });

    revalidatePath(`/templates/${id}`);
    revalidatePath("/templates");

    return { success: true, data: updatedTemplate };
  } catch (error: any) {
    console.error("Error publishing template:", error);
    return {
      success: false,
      error: error.message || "Failed to publish template",
    };
  }
}
