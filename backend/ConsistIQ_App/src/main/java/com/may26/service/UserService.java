package com.may26.service;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
	
	private BCryptPasswordEncoder encoder =new BCryptPasswordEncoder();
	
	public String encryptPassword(String password) {
		return encoder.encode(password);
	}
	
	public boolean matchPassword(String rawPassword,String encodedPassword) {
		return encoder.matches(rawPassword, encodedPassword);
		
	}

}
