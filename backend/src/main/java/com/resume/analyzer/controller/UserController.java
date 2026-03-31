package com.resume.analyzer.controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.CrossOrigin;
import com.resume.analyzer.model.Role;
import com.resume.analyzer.model.User;
import com.resume.analyzer.service.UserService;


@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;
    @GetMapping("/register")
    public String testRegister() {
        return "Register endpoint working";
    }

    @PostMapping("/register")
    public User registerUser(@RequestBody User user) {
        return userService.saveUser(user);
    }
    @GetMapping("/testsave")
    public User testSave() {
        User user = new User("Anushka", "anushka@gmail.com", "1234", Role.USER);
        return userService.saveUser(user);
    }
}