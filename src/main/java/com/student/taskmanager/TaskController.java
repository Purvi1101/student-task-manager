package com.student.taskmanager;

import com.student.taskmanager.model.Task;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;

@RestController
@CrossOrigin(origins = "*")
public class TaskController {

    private List<Task> tasks = new ArrayList<>();
    private int taskId = 1;

    @PostMapping("/tasks")
    public Task addTask(@RequestBody Task task) {
        task.setId(taskId++);
        tasks.add(task);
        return task;
    }

    @GetMapping("/tasks")
    public List<Task> getTasks() {
        return tasks;
    }
}
