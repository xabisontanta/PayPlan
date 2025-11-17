import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2.49.8";
const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-550ca5f0/health", (c) => {
  return c.json({ status: "ok" });
});

// ==================== USER PROFILE ====================
app.get("/make-server-550ca5f0/user/profile", async (c) => {
  try {
    const profile = await kv.get("user_profile");
    return c.json(profile || {
      name: "Thabo",
      email: "thabo.mokoena@email.com",
      lastLogin: new Date().toISOString(),
      lastExpenseUpdate: null,
      emailNotificationsEnabled: true
    });
  } catch (error) {
    console.error("Error fetching user profile:", error);
    return c.json({ error: "Failed to fetch profile" }, 500);
  }
});

app.put("/make-server-550ca5f0/user/profile", async (c) => {
  try {
    const data = await c.req.json();
    // Ensure activity tracking fields are preserved
    const existing = await kv.get("user_profile") || {};
    const updatedProfile = {
      ...existing,
      ...data,
      // Update lastLogin if this is a login update
      lastLogin: data.lastLogin || existing.lastLogin || new Date().toISOString(),
      // Preserve notification preference if not explicitly set
      emailNotificationsEnabled: data.emailNotificationsEnabled !== undefined
        ? data.emailNotificationsEnabled
        : existing.emailNotificationsEnabled !== undefined
          ? existing.emailNotificationsEnabled
          : true
    };
    await kv.set("user_profile", updatedProfile);
    return c.json({ success: true, data: updatedProfile });
  } catch (error) {
    console.error("Error updating user profile:", error);
    return c.json({ error: "Failed to update profile" }, 500);
  }
});

// ==================== INCOME & BUDGET ====================
app.get("/make-server-550ca5f0/budget/income", async (c) => {
  try {
    const income = await kv.get("budget_income");
    return c.json(income || { actual: 0, projected: 0, previousMonthExpenses: 0 });
  } catch (error) {
    console.error("Error fetching income:", error);
    return c.json({ error: "Failed to fetch income" }, 500);
  }
});

app.put("/make-server-550ca5f0/budget/income", async (c) => {
  try {
    const data = await c.req.json();
    await kv.set("budget_income", data);
    return c.json({ success: true, data });
  } catch (error) {
    console.error("Error updating income:", error);
    return c.json({ error: "Failed to update income" }, 500);
  }
});

app.get("/make-server-550ca5f0/budget/salary-date", async (c) => {
  try {
    const salaryDate = await kv.get("salary_date");
    return c.json(salaryDate || { date: new Date().toISOString() });
  } catch (error) {
    console.error("Error fetching salary date:", error);
    return c.json({ error: "Failed to fetch salary date" }, 500);
  }
});

app.put("/make-server-550ca5f0/budget/salary-date", async (c) => {
  try {
    const data = await c.req.json();
    await kv.set("salary_date", data);
    return c.json({ success: true, data });
  } catch (error) {
    console.error("Error updating salary date:", error);
    return c.json({ error: "Failed to update salary date" }, 500);
  }
});

// ==================== EXPENSES ====================
app.get("/make-server-550ca5f0/expenses", async (c) => {
  try {
    const expenses = await kv.get("expenses");
    return c.json(expenses || []);
  } catch (error) {
    console.error("Error fetching expenses:", error);
    return c.json({ error: "Failed to fetch expenses" }, 500);
  }
});

app.post("/make-server-550ca5f0/expenses", async (c) => {
  try {
    const newExpense = await c.req.json();
    const expenses = await kv.get("expenses") || [];
    const expenseWithId = {
      ...newExpense,
      id: Date.now().toString(),
    };
    expenses.push(expenseWithId);
    await kv.set("expenses", expenses);

    // Update user's last expense update timestamp
    const profile = await kv.get("user_profile") || {};
    profile.lastExpenseUpdate = new Date().toISOString();
    await kv.set("user_profile", profile);

    return c.json({ success: true, data: expenseWithId });
  } catch (error) {
    console.error("Error creating expense:", error);
    return c.json({ error: "Failed to create expense" }, 500);
  }
});

app.delete("/make-server-550ca5f0/expenses/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const expenses = await kv.get("expenses") || [];
    const filtered = expenses.filter((exp: any) => exp.id !== id);
    await kv.set("expenses", filtered);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting expense:", error);
    return c.json({ error: "Failed to delete expense" }, 500);
  }
});

// ==================== BUDGET CATEGORIES ====================
app.get("/make-server-550ca5f0/categories", async (c) => {
  try {
    const categories = await kv.get("budget_categories");
    return c.json(categories || []);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return c.json({ error: "Failed to fetch categories" }, 500);
  }
});

app.put("/make-server-550ca5f0/categories", async (c) => {
  try {
    const categories = await c.req.json();
    await kv.set("budget_categories", categories);
    return c.json({ success: true, data: categories });
  } catch (error) {
    console.error("Error saving categories:", error);
    return c.json({ error: "Failed to save categories" }, 500);
  }
});

app.post("/make-server-550ca5f0/categories/:categoryId/items", async (c) => {
  try {
    const categoryId = c.req.param("categoryId");
    const newItem = await c.req.json();
    const categories = await kv.get("budget_categories") || [];
    
    const updatedCategories = categories.map((cat: any) => {
      if (cat.id === categoryId) {
        const itemWithId = {
          ...newItem,
          id: Date.now().toString(),
        };
        return {
          ...cat,
          items: [...cat.items, itemWithId],
        };
      }
      return cat;
    });
    
    await kv.set("budget_categories", updatedCategories);
    return c.json({ success: true, data: updatedCategories });
  } catch (error) {
    console.error("Error adding category item:", error);
    return c.json({ error: "Failed to add category item" }, 500);
  }
});

app.delete("/make-server-550ca5f0/categories/:categoryId/items/:itemId", async (c) => {
  try {
    const categoryId = c.req.param("categoryId");
    const itemId = c.req.param("itemId");
    const categories = await kv.get("budget_categories") || [];
    
    const updatedCategories = categories.map((cat: any) => {
      if (cat.id === categoryId) {
        return {
          ...cat,
          items: cat.items.filter((item: any) => item.id !== itemId),
        };
      }
      return cat;
    });
    
    await kv.set("budget_categories", updatedCategories);
    return c.json({ success: true, data: updatedCategories });
  } catch (error) {
    console.error("Error deleting category item:", error);
    return c.json({ error: "Failed to delete category item" }, 500);
  }
});

// ==================== GOALS ====================
app.get("/make-server-550ca5f0/goals", async (c) => {
  try {
    const goals = await kv.get("goals");
    return c.json(goals || []);
  } catch (error) {
    console.error("Error fetching goals:", error);
    return c.json({ error: "Failed to fetch goals" }, 500);
  }
});

app.post("/make-server-550ca5f0/goals", async (c) => {
  try {
    const newGoal = await c.req.json();
    const goals = await kv.get("goals") || [];
    const goalWithId = {
      ...newGoal,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    goals.push(goalWithId);
    await kv.set("goals", goals);
    return c.json({ success: true, data: goalWithId });
  } catch (error) {
    console.error("Error creating goal:", error);
    return c.json({ error: "Failed to create goal" }, 500);
  }
});

app.put("/make-server-550ca5f0/goals/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const updates = await c.req.json();
    const goals = await kv.get("goals") || [];
    
    const updatedGoals = goals.map((goal: any) => {
      if (goal.id === id) {
        return { ...goal, ...updates };
      }
      return goal;
    });
    
    await kv.set("goals", updatedGoals);
    return c.json({ success: true, data: updatedGoals });
  } catch (error) {
    console.error("Error updating goal:", error);
    return c.json({ error: "Failed to update goal" }, 500);
  }
});

app.delete("/make-server-550ca5f0/goals/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const goals = await kv.get("goals") || [];
    const filtered = goals.filter((goal: any) => goal.id !== id);
    await kv.set("goals", filtered);
    return c.json({ success: true });
  } catch (error) {
    console.error("Error deleting goal:", error);
    return c.json({ error: "Failed to delete goal" }, 500);
  }
});

// ==================== EMAIL NOTIFICATIONS ====================

// Get inactive users who haven't updated expenses in 7+ days and have notifications enabled
app.get("/make-server-550ca5f0/notifications/inactive-users", async (c) => {
  try {
    const profile = await kv.get("user_profile");
    if (!profile || !profile.emailNotificationsEnabled) {
      return c.json([]);
    }

    const lastExpenseUpdate = profile.lastExpenseUpdate;
    if (!lastExpenseUpdate) {
      // User has never updated expenses, consider them inactive
      return c.json([profile]);
    }

    const lastUpdate = new Date(lastExpenseUpdate);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    if (lastUpdate < sevenDaysAgo) {
      return c.json([profile]);
    }

    return c.json([]);
  } catch (error) {
    console.error("Error fetching inactive users:", error);
    return c.json({ error: "Failed to fetch inactive users" }, 500);
  }
});

// Send weekly motivation email
app.post("/make-server-550ca5f0/notifications/send-weekly-motivation", async (c) => {
  try {
    const inactiveUsers = await kv.get("user_profile");
    if (!inactiveUsers || !inactiveUsers.emailNotificationsEnabled) {
      return c.json({ success: true, message: "No users to notify" });
    }

    const lastExpenseUpdate = inactiveUsers.lastExpenseUpdate;
    const daysSinceLastUpdate = lastExpenseUpdate
      ? Math.floor((new Date().getTime() - new Date(lastExpenseUpdate).getTime()) / (1000 * 60 * 60 * 24))
      : null;

    // Create Supabase client for email
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Time to Update Your Bills - PayPlan</title>
        </head>
        <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 40px 20px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 28px;">📊 PayPlan Reminder</h1>
          </div>

          <div style="background: white; padding: 40px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
            <h2 style="color: #333; margin-top: 0;">Hi ${inactiveUsers.name || 'there'}! 👋</h2>

            <p style="font-size: 16px; margin-bottom: 20px;">
              It's been ${daysSinceLastUpdate ? `${daysSinceLastUpdate} days` : 'a while'} since you last updated your expenses in PayPlan.
              Keeping your financial records current helps you stay on top of your budget and achieve your goals!
            </p>

            <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #495057;">💡 Quick Actions:</h3>
              <ul style="margin: 0; padding-left: 20px;">
                <li>Add any new bills or expenses you've incurred</li>
                <li>Review your budget categories</li>
                <li>Check your savings progress toward goals</li>
                <li>Update your income if it has changed</li>
              </ul>
            </div>

            <div style="text-align: center; margin: 30px 0;">
              <a href="https://your-payplan-app.com" style="background: #667eea; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
                Open PayPlan Now 🚀
              </a>
            </div>

            <p style="font-size: 14px; color: #6c757d; margin-bottom: 20px;">
              Staying financially organized is the first step to financial freedom. You've got this! 💪
            </p>

            <hr style="border: none; border-top: 1px solid #e9ecef; margin: 20px 0;">

            <p style="font-size: 12px; color: #6c757d; margin: 0;">
              You're receiving this because you have email notifications enabled in PayPlan.<br>
              <a href="#" style="color: #667eea;">Unsubscribe</a> | <a href="#" style="color: #667eea;">Update Preferences</a>
            </p>
          </div>
        </body>
      </html>
    `;

    const { error } = await supabase.auth.admin.sendEmail({
      email: inactiveUsers.email,
      subject: "Time to Update Your Bills - PayPlan Reminder",
      html: emailHtml,
    });

    if (error) {
      console.error("Error sending email:", error);
      return c.json({ error: "Failed to send email" }, 500);
    }

    // Log the email sent
    console.log(`Motivation email sent to ${inactiveUsers.email}`);

    return c.json({
      success: true,
      message: "Motivation email sent successfully",
      recipient: inactiveUsers.email
    });
  } catch (error) {
    console.error("Error sending weekly motivation email:", error);
    return c.json({ error: "Failed to send motivation email" }, 500);
  }
});

Deno.serve(app.fetch);
