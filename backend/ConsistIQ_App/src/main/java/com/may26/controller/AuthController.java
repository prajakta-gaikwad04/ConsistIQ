package com.may26.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.may26.dto.AuthRequest;
import com.may26.entity.User;
import com.may26.jwt.JwtUtil;
import com.may26.repository.UserRepository;
import com.may26.service.UserService;
@RestController
@RequestMapping("/auth")
public class AuthController {
	
	@Autowired
	private UserRepository userRepository;
	
	@Autowired
	private UserService userService;
	
	@Autowired
	private JwtUtil jwtUtil;
	
	@PostMapping("/register")
	public String register(@RequestBody AuthRequest request) {
		
		if(userRepository.findByEmail(request.getEmail()).isPresent()) {
			return "Email already exists";
		}
		User user=new User();
		
		user.setName(request.getName());
		user.setEmail(request.getEmail());
		
		user.setPassword(userService.encryptPassword(request.getPassword()
				)
		);
		
		userRepository.save(user);
		
		return "User registred Successfully";
	}
	
	@PostMapping("/login")
	public String login(@RequestBody AuthRequest request) {
		
		User user=userRepository.findByEmail(request.getEmail()).orElse(null);
		
		if(user==null) {
			return "User Not Found!";
		}
		
		boolean isPasswordCorrect=userService.matchPassword(request.getPassword(),user.getPassword());
		
		if(!isPasswordCorrect) {
			return "Invalid Password!";
		}
		String token=jwtUtil.generateToken(user.getEmail());
		return token;
	}
	

}
