import React from "react";
import { getTaskDetails } from "../models/ApiService"; // API Service to fetch task details
const taskDetailsJson = require("../assets/json/TaskDetailsJson.json"); // Fallback data

class TaskModel {
  constructor(taskId) {
    this.taskId = taskId; // Store the taskId
  }

  async fetchTaskDetails() {
    // Try to fetch from backend first
    try {
      const response = await fetch(`${process.env.REACT_APP_GOOGLE_API_ENDPOINT || 'http://localhost:8000'}/tasks/${this.taskId}`);
      if (response.ok) {
        const data = await response.json();
        if (data && data.task) {
          return data.task;
        }
      }
    } catch (err) {
      // Ignore and fallback
    }
    // Fallback to static JSON
    const fallbackTask = taskDetailsJson.find((task) => String(task.id) === String(this.taskId));
    if (!fallbackTask) {
      throw new Error(`Task with ID ${this.taskId} not found in fallback JSON.`);
    }
    return fallbackTask;
  }
  

  // Synchronous metadata retrieval (Requires fetched task details)
  async getTaskMetadata() {
    try {
      const task = await this.fetchTaskDetails(); // Fetch task details asynchronously
      // Debug: log the raw task object to verify fields
      console.log('Fetched Task (Google API):', task);
      // Google Tasks API alignment
      return {
        id: task.id,
        due: task.due || task.dueDate || '', // Google: 'due', fallback to local
        title: task.title,
        taskDescription: task.notes || task.taskDescription || '', // Google: 'notes', fallback
        status: task.status,
        priority: task.priority || '', // Google Tasks does not have priority by default
        assignee: task.assignee || task.assignedToName || '', // fallback
        taskCategory: task.taskCategory || '',
        checklist: task.checklist || [],
        role: "Associate",
      };
    } catch (error) {
      console.error("Failed to get task metadata:", error);
      return null; // Return null if something goes wrong
    }
  }
}

export default TaskModel;

